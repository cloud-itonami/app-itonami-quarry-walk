import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objQuarryWalkBlueprint = defineObject({
  apiName: "QuarryWalkBlueprint",
  displayName: "Quarry Walk Blueprint",
  pluralDisplayName: "Quarry Walk Blueprints",
  description: "Top-level configuration contract for the quarry-walk game, restored from the legacy kami-engine Rust crate as part of the clj-wgsl migration.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    blueprintId: str(),
    blueprintName: str(),
    domainSlug: str(),
    isActive: bool(),
    lastModifiedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBiomeSelection = defineObject({
  apiName: "BiomeSelection",
  displayName: "Biome Selection",
  pluralDisplayName: "Biome Selections",
  description: "Typed scalar record governing which biome the quarry-walk scene renders, replacing open-ended host map exposure.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    biomeCode: str(),
    isDefault: bool(),
    selectionWeight: dbl(),
    lastToggledAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCameraModeConfig = defineObject({
  apiName: "CameraModeConfig",
  displayName: "Camera Mode Configuration",
  pluralDisplayName: "Camera Mode Configurations",
  description: "Typed scalar record for camera mode assignment, replacing the legacy wasm-bindgen camera/input wiring.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    modeCode: str(),
    fieldOfViewDegrees: dbl(),
    isLocked: bool(),
    lastReassignedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTerrainAdapterParams = defineObject({
  apiName: "TerrainAdapterParams",
  displayName: "Terrain Adapter Parameters",
  pluralDisplayName: "Terrain Adapter Parameterses",
  description: "Typed scalar record for terrain and water adapter parameters consumed by kami_pipelines.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    adapterVersion: str(),
    waterLevelMeters: dbl(),
    lodDistanceMeters: dbl(),
    isRefreshPending: bool(),
    lastRefreshedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSpawnPosition = defineObject({
  apiName: "SpawnPosition",
  displayName: "Spawn Position",
  pluralDisplayName: "Spawn Positions",
  description: "Typed scalar record for the player spawn coordinate, preserving portable configuration without exposing an open-ended host map.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    xCoordinate: dbl(),
    yCoordinate: dbl(),
    zCoordinate: dbl(),
    isGroundLevel: bool(),
    lastUpdatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPipelineWiringRecord = defineObject({
  apiName: "PipelineWiringRecord",
  displayName: "Pipeline Wiring Record",
  pluralDisplayName: "Pipeline Wiring Records",
  description: "Record tracking the capability-gated wiring between KamiApp, kami_pipelines, and kami_terrain_scene builder calls.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    wiringSlot: str(),
    sourceStage: str(),
    targetStage: str(),
    isCapabilityGated: bool(),
    wiringOrder: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBiomeSelections = defineLink({
  apiName: "biomeSelections",
  one: {
    object: objQuarryWalkBlueprint,
    metadata: {
      apiName: "biomeSelections",
      displayName: "biomeSelections",
      pluralDisplayName: "biomeSelections",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBiomeSelection,
    metadata: {
      apiName: "parentBlueprint",
      displayName: "parentBlueprint",
      pluralDisplayName: "parentBlueprint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCameraModeConfigs = defineLink({
  apiName: "cameraModeConfigs",
  one: {
    object: objQuarryWalkBlueprint,
    metadata: {
      apiName: "cameraModeConfigs",
      displayName: "cameraModeConfigs",
      pluralDisplayName: "cameraModeConfigs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCameraModeConfig,
    metadata: {
      apiName: "parentBlueprint",
      displayName: "parentBlueprint",
      pluralDisplayName: "parentBlueprint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTerrainAdapterParams = defineLink({
  apiName: "terrainAdapterParams",
  one: {
    object: objQuarryWalkBlueprint,
    metadata: {
      apiName: "terrainAdapterParams",
      displayName: "terrainAdapterParams",
      pluralDisplayName: "terrainAdapterParams",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTerrainAdapterParams,
    metadata: {
      apiName: "parentBlueprint",
      displayName: "parentBlueprint",
      pluralDisplayName: "parentBlueprint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSpawnPositions = defineLink({
  apiName: "spawnPositions",
  one: {
    object: objQuarryWalkBlueprint,
    metadata: {
      apiName: "spawnPositions",
      displayName: "spawnPositions",
      pluralDisplayName: "spawnPositions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSpawnPosition,
    metadata: {
      apiName: "parentBlueprint",
      displayName: "parentBlueprint",
      pluralDisplayName: "parentBlueprint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPipelineWiringRecords = defineLink({
  apiName: "pipelineWiringRecords",
  one: {
    object: objQuarryWalkBlueprint,
    metadata: {
      apiName: "pipelineWiringRecords",
      displayName: "pipelineWiringRecords",
      pluralDisplayName: "pipelineWiringRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPipelineWiringRecord,
    metadata: {
      apiName: "parentBlueprint",
      displayName: "parentBlueprint",
      pluralDisplayName: "parentBlueprint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "quarryWalkConfigurationToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "quarryWalkConfigurationGovernedRecords",
      displayName: "quarryWalkConfigurationGovernedRecords",
      pluralDisplayName: "quarryWalkConfigurationGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQuarryWalkBlueprint,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "quarryWalkConfigurationToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "quarryWalkConfigurationDomainItems",
      displayName: "quarryWalkConfigurationDomainItems",
      pluralDisplayName: "quarryWalkConfigurationDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQuarryWalkBlueprint,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionActivateQuarryWalkBlueprint = defineCreateObjectAction({
  objectType: objQuarryWalkBlueprint,
  apiName: "activate-quarry-walk-blueprint",
  displayName: "Activate Quarry Walk Blueprint",
  description: "Activates a quarry-walk blueprint, transitioning it from VALIDATE_ONLY to VALIDATE_AND_EXECUTE admission.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    blueprintId: reqStr(),
    blueprintName: reqStr(),
    domainSlug: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateQuarryWalkBlueprint = defineCreateObjectAction({
  objectType: objQuarryWalkBlueprint,
  apiName: "deactivate-quarry-walk-blueprint",
  displayName: "Deactivate Quarry Walk Blueprint",
  description: "Deactivates a quarry-walk blueprint, revoking its execution admission and egress permission.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    blueprintId: reqStr(),
    blueprintName: reqStr(),
    domainSlug: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReassignCameraMode = defineCreateObjectAction({
  objectType: objCameraModeConfig,
  apiName: "reassign-camera-mode",
  displayName: "Reassign Camera Mode",
  description: "Reassigns the active camera mode for a quarry-walk blueprint, respecting lock constraints.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    modeCode: reqStr(),
    fieldOfViewDegrees: reqDbl(),
    isLocked: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRefreshTerrainAdapter = defineCreateObjectAction({
  objectType: objTerrainAdapterParams,
  apiName: "refresh-terrain-adapter",
  displayName: "Refresh Terrain Adapter",
  description: "Triggers a refresh of terrain and water adapter parameters for the quarry-walk scene.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    adapterVersion: reqStr(),
    waterLevelMeters: reqDbl(),
    lodDistanceMeters: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionToggleBiomeSelection = defineCreateObjectAction({
  objectType: objBiomeSelection,
  apiName: "toggle-biome-selection",
  displayName: "Toggle Biome Selection",
  description: "Toggles the active biome selection for the quarry-walk scene.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    biomeCode: reqStr(),
    isDefault: reqBool(),
    selectionWeight: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateSpawnCoordinates = defineCreateObjectAction({
  objectType: objSpawnPosition,
  apiName: "update-spawn-coordinates",
  displayName: "Update Spawn Coordinates",
  description: "Updates the x, y, z spawn coordinates for the quarry-walk player entry point.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    xCoordinate: reqDbl(),
    yCoordinate: reqDbl(),
    zCoordinate: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
