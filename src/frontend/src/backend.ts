// Auto-generated backend stub for static landing page
// No Motoko backend required for this project

import { HttpAgent } from "@icp-sdk/core/agent";

export type backendInterface = Record<string, never>;

export interface ExternalBlob {
  getBytes(): Promise<Uint8Array>;
  onProgress?: (progress: number) => void;
}

export namespace ExternalBlob {
  export function fromURL(_url: string): ExternalBlob {
    return {
      getBytes: async () => new Uint8Array(),
    };
  }
}

export interface CreateActorOptions {
  agentOptions?: Record<string, unknown>;
  agent?: HttpAgent;
  processError?: (e: unknown) => never;
}

export async function createActor(
  _canisterId: string,
  _uploadFile: (file: ExternalBlob) => Promise<Uint8Array>,
  _downloadFile: (bytes: Uint8Array) => Promise<ExternalBlob>,
  _options?: CreateActorOptions,
): Promise<backendInterface> {
  return {};
}
