export const REPO_FULL_NAME = "cloud-itonami/app-itonami-quarry-walk" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-quarry-walk-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.quarrywalkconfig" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiQuarryWalk" as const;
export const ONTOLOGY_DISPLAY_NAME = "Quarry Walk Configuration Contract" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the quarry-walk game configuration contract governing spawn positions, camera modes, terrain/water adapter parameters, and biome selection within the Kami engine substrate." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/quarry-walk-config-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "QuarryWalkBlueprint": "entityId",
  "SpawnPosition": "entityId",
  "CameraModeConfig": "entityId",
  "TerrainAdapterParams": "entityId",
  "BiomeSelection": "entityId",
  "PipelineWiringRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "activate-quarry-walk-blueprint": {
    "objectType": "QuarryWalkBlueprint",
    "primaryKey": "entityId"
  },
  "deactivate-quarry-walk-blueprint": {
    "objectType": "QuarryWalkBlueprint",
    "primaryKey": "entityId"
  },
  "update-spawn-coordinates": {
    "objectType": "SpawnPosition",
    "primaryKey": "entityId"
  },
  "toggle-biome-selection": {
    "objectType": "BiomeSelection",
    "primaryKey": "entityId"
  },
  "reassign-camera-mode": {
    "objectType": "CameraModeConfig",
    "primaryKey": "entityId"
  },
  "refresh-terrain-adapter": {
    "objectType": "TerrainAdapterParams",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
