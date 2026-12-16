export const REPO_FULL_NAME = "cloud-itonami/app-itonami-quarry-walk" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-quarry-walk-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.quarrywalkconfiguration" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiQuarryWalk" as const;
export const ONTOLOGY_DISPLAY_NAME = "Quarry Walk Configuration Contract" as const;
export const ONTOLOGY_SUMMARY = "Safety-gated configuration ontology for the quarry-walk game blueprint, governing spawn positions, camera modes, biome selections, terrain adapter parameters, and pipeline wiring records migrated from" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "quarryWalkConfigurationToRepositoryAnchor",
    "fromObject": "QuarryWalkBlueprint",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "quarryWalkConfigurationToCanonicalParent",
    "fromObject": "QuarryWalkBlueprint",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/quarry-walk-configuration-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "QuarryWalkBlueprint": "entityId",
  "BiomeSelection": "entityId",
  "CameraModeConfig": "entityId",
  "TerrainAdapterParams": "entityId",
  "SpawnPosition": "entityId",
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
  "reassign-camera-mode": {
    "objectType": "CameraModeConfig",
    "primaryKey": "entityId"
  },
  "refresh-terrain-adapter": {
    "objectType": "TerrainAdapterParams",
    "primaryKey": "entityId"
  },
  "toggle-biome-selection": {
    "objectType": "BiomeSelection",
    "primaryKey": "entityId"
  },
  "update-spawn-coordinates": {
    "objectType": "SpawnPosition",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
