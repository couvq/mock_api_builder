import type { EndpointConfig } from "@mock-api-builder/schema";

const endpointBaseUrl = "/v1/api/endpoint";

export const getAllEndpoints = async (): Promise<EndpointConfig[]> => {
  const response = await fetch(endpointBaseUrl);

  if (!response.ok) {
    throw new Error(
      `Failed to fetch endpoints: ${response.status} ${response.statusText}`,
    );
  }

  return (await response.json()) as EndpointConfig[];
};

export const getEndpointById = async (
  endpointId: string,
): Promise<EndpointConfig> => {
  const response = await fetch(`${endpointBaseUrl}/${endpointId}`);

  if (!response.ok) {
    throw new Error(
      `Failed to fetch endpoint: ${response.status} ${response.statusText}`,
    );
  }

  return (await response.json()) as EndpointConfig;
};

export class UpdateEndpointError extends Error {
  readonly status: number;
  readonly statusText: string;

  constructor(status: number, statusText: string) {
    super(`An error occurred while updating endpoint: ${status} ${statusText}`);
    this.name = "UpdateEndpointError";
    this.status = status;
    this.statusText = statusText;
  }
}

export const updateEndpoint = async (
  newEndpointConfiguration: EndpointConfig,
): Promise<EndpointConfig> => {
  const response = await fetch(endpointBaseUrl, {
    headers: {
      "Content-Type": "application/json",
    },
    method: "PUT",
    body: JSON.stringify(newEndpointConfiguration),
  });

  if (!response.ok) {
    throw new UpdateEndpointError(response.status, response.statusText);
  }

  return (await response.json()) as EndpointConfig;
};

export class CreateEndpointError extends Error {
  readonly status: number;
  readonly statusText: string;

  constructor(status: number, statusText: string) {
    super(`An error occurred while creating endpoint: ${status} ${statusText}`);
    this.name = "CreateEndpointError";
    this.status = status;
    this.statusText = statusText;
  }
}

export const createEndpoint = async (
  newEndpointConfiguration: Omit<EndpointConfig, "id">,
): Promise<EndpointConfig> => {
  const response = await fetch(endpointBaseUrl, {
    headers: {
      "Content-Type": "application/json",
    },
    method: "POST",
    body: JSON.stringify(newEndpointConfiguration),
  });

  if (!response.ok) {
    throw new CreateEndpointError(response.status, response.statusText);
  }

  return (await response.json()) as EndpointConfig;
};

export const deleteEndpoint = async (endpointId: string): Promise<void> => {
  const response = await fetch(`${endpointBaseUrl}/${endpointId}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error(
      `An error occurred while deleting endpoint: ${response.status} ${response.statusText}`,
    );
  }
};
