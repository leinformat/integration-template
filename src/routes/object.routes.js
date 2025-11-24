import express from "express";
import { list, get, create, update, remove } from "../controllers/records.controller.js";


export default function objectRoutes({ HubSpotService }) {
  const router = express.Router({ mergeParams: true });

  // GET /api/v1/contacts - get all contacts
  router.get("/", (req, res) => list(req, res, HubSpotService));

   // GET /api/v1/contacts/:id - get a single contact
  router.get("/:id", (req, res) => get(req, res, HubSpotService));

  // POST /api/v1/contacts - create a new contact
  router.post("/", (req, res) => create(req, res, HubSpotService));

  // PATCH /api/v1/contacts - create a new contact
  router.patch("/:id", (req, res) => update(req, res, HubSpotService));

  // DELETE /api/v1/contacts/:id - delete a single contact
  router.delete("/:id", (req, res) => remove(req, res, HubSpotService));

  return router;
}