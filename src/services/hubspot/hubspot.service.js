import { hubspotClient } from "./hubspot.client.js";

class HubSpotService {
  constructor({
    client = hubspotClient,
    crmPath = "/crm/v3/objects",
    associationsPath = "/crm/v4/associations",
    graphqlPath = "/collector/graphql",
  }={}) {
    this.client = client;
    this.crmPath = crmPath;
    this.associationsPath = associationsPath;
    this.graphqlPath = graphqlPath;
  }

  // ------------------------------------------------------
  // CRUD
  // ------------------------------------------------------
  getRecordById = async ({
    objectType,
    id,
    properties = [],
    associations = [],
  }) => {
    const params = {
      ...(properties.length && { properties: properties.join(",") }),
      ...(associations.length && { associations: associations.join(",") }),
    };

    const { data } = await this.client.get(`${this.crmPath}/${objectType}/${id}`,{ params });
    return data;
  };

  getRecords = async ({
    objectType,
    properties = [],
    associations = [],
    limit = 100,
    after = null,
  }) => {
    const params = {
      limit,
      ...(after && { after }),
      ...(properties.length && { properties: properties.join(",") }),
      ...(associations.length && { associations: associations.join(",") }),
    };

    const { data } = await this.client.get(`${this.crmPath}/${objectType}`, {
      params,
    });

    return data;
  };

  createRecord = async ({ objectType, properties, associations = [] }) => {
    const payload = {
      properties,
      ...(associations.length && { associations }),
    };

    const { data } = await this.client.post(
      `${this.crmPath}/${objectType}`,
      payload
    );
    return data;
  };

  updateRecord = async ({ objectType, id, properties }) => {
    const payload = {
      properties
    };

    const { data } = await this.client.patch(`${this.crmPath}/${objectType}/${id}`,payload);
    return data;
  };

  deleteRecord = async ({ objectType, id }) => {
    const { data } = await this.client.delete(`${this.crmPath}/${objectType}/${id}`);
    return { id };
  };

  // ------------------------------------------------------
  // BATCH
  // ------------------------------------------------------
  createRecordsBatch = async (objectType, records) => {
    const { data } = await this.client.post(
      `${this.crmPath}/${objectType}/batch/create`,
      {
        inputs: records,
      }
    );
    return data;
  };

  updateRecordsBatch = async (objectType, records) => {
    const { data } = await this.client.post(
      `${this.crmPath}/${objectType}/batch/update`,
      {
        inputs: records,
      }
    );
    return data;
  };

  getRecordsBatch = async (objectType, ids, properties = []) => {
    const body = {
      inputs: ids.map((id) => ({ id })),
      properties,
    };
    const { data } = await this.client.post(
      `${this.crmPath}/${objectType}/batch/read`,
      body
    );
    return data.results;
  };

  // ------------------------------------------------------
  // SEARCH
  // ------------------------------------------------------
  searchRecords = async (objectType, searchPayload) => {
    const { data } = await this.client.post(
      `${this.crmPath}/${objectType}/search`,
      searchPayload
    );
    return data.results;
  };

  // ------------------------------------------------------
  // ASSOCIATIONS
  // ------------------------------------------------------
  associateRecords = async (
    fromType,
    fromId,
    toType,
    toId,
    associationType
  ) => {
    const body = [
      {
        from: { id: fromId },
        to: { id: toId },
        type: associationType,
      },
    ];
    const { data } = await this.client.post(
      `${this.associationsPath}/${fromType}/${fromId}/to/${toType}`,
      body
    );
    return data;
  };

  // ------------------------------------------------------
  // GRAPHQL
  // ------------------------------------------------------
  graphql = async ({ operationName, query, variables }) => {
    const { data } = await this.client.post(`${this.graphqlPath}`, {
      operationName,
      query,
      variables,
    });
    return data.data || data;
  };
}

export default new HubSpotService();