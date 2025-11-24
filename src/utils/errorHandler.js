const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const handler = async (serviceToExecute, data) => {
  const maxRetries = 3;
  let delay = 500; // exponential backoff base

  for (let retry = 1; retry <= maxRetries; retry++) {
    try {
      // Always execute the service
      return await serviceToExecute(data);

    } catch (error) {
      const isRateLimit = error.code === 429;

      // ------------------------------
      // RATE LIMIT CONTROL (429)
      // ------------------------------
      if (isRateLimit && retry < maxRetries) {
        console.warn(
          `⚠️ HubSpot Rate Limit — Retry ${retry}/${maxRetries} in ${delay}ms`
        );

        await sleep(delay);
        delay *= 2; // EXPO BACKOFF
        continue;
      }

      // ------------------------------
      // HUBSPOT STANDARD ERROR FORMAT
      // ------------------------------
      if (error?.body?.message && error?.body?.status) {
        throw {
          success: false,
          message: error.response.data,
          status: error.body.status,
          code: error.code,
          data,
        };
      }

      // ------------------------------
      // GENERIC ERROR
      // ------------------------------
      throw {
        success: false,
        message: error.response.data || "Unknown error",
        code: error.code || "UNKNOWN",
        data,
      };
    }
  }
};

const throwError = (error) => {
  throw {
    message: error.message,
    data: error.data
  };
};

export { handler, sleep, throwError };