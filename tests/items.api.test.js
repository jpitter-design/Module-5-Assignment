// YOUR WORK STARTS HERE.
// Write an integration test for GET /api/items/:id (app.js).
// Requirement: fire a REAL request with supertest against the exported
// app, and assert on both the status code and the shape of the JSON body.
// Cover both the success case (id 1 or 2) and the 404 case (a missing id).
//
import { describe, it, expect } from "vitest";
import request from "supertest";
import app from "../app.js";

describe("GET /api/items/:id", () => {
  it("returns 200 and the item for an existing id", async () => {
    const res = await request(app).get("/api/items/1");
    // assert res.status and res.body here

    
    expect(res.status).toBe(200);
    expect(res.body).toStrictEqual({
    id: 1,
    name: 'Notebook',
    inStock: true,
    label: "Notebook (in stock)",
  });
});
  
it("returns 200 and the item for an existing id", async () => {
    const res = await request(app).get("/api/items/2");
    expect(res.status).toBe(200);
    expect(res.body).toStrictEqual({
    id: 2,
    name: 'Pen',
    inStock: false,
    label: "Pen (out of stock)",
  });
});

it("returns 404 for a missing id", async () => {
    const res = await request(app).get("/api/items/999");

    expect(res.status).toBe(404);
    expect(res.body).toStrictEqual({
    error: 'Item not found'
  });
  });
});