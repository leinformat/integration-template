import { errorHandler, parseQueryArray } from "../utils/index.js";

export const list = async (req, res, HubspotService) => {
  try {
    const { objectType } = req.params;
    const { limit = 100,after = null, properties = "", associations = ""} = req.query;

    const data = {
      objectType,
      properties: parseQueryArray(properties),
      associations: parseQueryArray(associations),
      limit,
      after
    };

    const response = await errorHandler.handler(
      HubspotService.getRecords,
      data
    );

    res.status(200).json({ success: true, data: response || [] });
  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false, error: "Internal Server Error" });
  }
};

export const get = async (req, res, HubspotService) => {
  try {
    const { id, objectType } = req.params;
    const { properties = "", associations = ""} = req.query;

    const data = {
      objectType,
      id,
      properties: parseQueryArray(properties),
      associations: parseQueryArray(associations)
    };

    const response = await errorHandler.handler(
      HubspotService.getRecordById,
      data
    );

    res.status(200).json({ success: true, data: response || {} });
  } catch (err) {
    res.status(500).json(err);
  }
};

export const create = async (req, res, HubspotService) => {
  try {
    const { objectType } = req.params;
    const { properties, associations=[] } = req.body;

    const data = {
      objectType,
      properties,
      associations
    };

    const response = await errorHandler.handler(
      HubspotService.createRecord,
      data
    );

    res.status(201).json({ success: true, data: response || [] });
  } catch (err) {
    res.status(500).json(err);
  }
};

export const update = async (req, res, HubspotService) => {
  try {
    const { id, objectType } = req.params;
    const { properties } = req.body;

    const data = {
      objectType,
      id,
      properties
    };

    const response = await errorHandler.handler(
      HubspotService.updateRecord,
      data
    );

    res.status(200).json({ success: true, data: response || [] });
  } catch (err) {
    console.log(err)
    res.status(500).json(err);
  }
};

export const remove = async (req, res, HubspotService) => {
  try {
    const { id, objectType } = req.params;

    const data = {
      objectType,
      id
    };

    const response = await errorHandler.handler(
      HubspotService.deleteRecord,
      data
    );

    res.status(200).json({ success: true, data: response || {} });
  } catch (err) {
    res.status(500).json(err);
  }
};