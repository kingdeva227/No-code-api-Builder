export interface Project {
  id: string;
  name: string;
  status: 'HEALTHY' | 'BUILDING' | 'DEGRADED';
  updated: string;
  version: string;
}

export interface Stats {
  apisCreated: number;
  buildsGenerated: number;
  activeEndpoints: number;
}

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';

export interface Endpoint {
  id: string;
  method: HttpMethod;
  path: string;
  description: string;
  status: 'active' | 'draft' | 'deprecated';
}

export interface SchemaField {
  id: string;
  name: string;
  type: 'String' | 'Number' | 'Boolean' | 'Object' | 'Array';
  required: boolean;
  children?: SchemaField[];
}
