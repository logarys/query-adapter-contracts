import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  QueryAdapterError,
  UnsupportedQueryAdapterError,
} from "../dist/index.js";

class FakeAdapter {
  getMetadata() {
    return {
      name: "fake",
      language: "fakeql",
      target: "memory",
      version: "0.1.0",
    };
  }

  supports(language, target) {
    return language === "fakeql" && target === "memory";
  }

  convert(input) {
    return {
      filter: {
        query: input.query,
      },
    };
  }
}

describe("QueryAdapter contract", () => {
  it("can be implemented by an adapter", () => {
    const adapter = new FakeAdapter();

    assert.equal(adapter.supports("fakeql", "memory"), true);
    assert.equal(adapter.supports("rsql", "mongodb"), false);
    assert.deepEqual(adapter.convert({ query: "level==error" }), {
      filter: {
        query: "level==error",
      },
    });
  });

  it("exposes runtime errors", () => {
    assert.ok(new QueryAdapterError("Boom") instanceof Error);
    assert.equal(
      new UnsupportedQueryAdapterError("rsql", "mongodb").message,
      "No query adapter found for rsql -> mongodb",
    );
  });
});
