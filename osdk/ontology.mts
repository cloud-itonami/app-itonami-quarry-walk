import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-quarry-walk under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objQuarryWalkBlueprint = defineObject({
  apiName: "QuarryWalkBlueprint",
  displayName: "Quarry Walk Blueprint",
  pluralDisplayName: "Quarry Walk Blueprints",
  description: "Top-level configuration contract artifact that binds together spawn, camera, terrain, and biome settings for a quarry-walk session.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    blueprintId: str(),
    blueprintName: str(),
    domainSlug: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSpawnPosition = defineObject({
  apiName: "SpawnPosition",
  displayName: "Spawn Position",
  pluralDisplayName: "Spawn Positions",
  description: "Typed scalar export defining the initial spawn coordinates and orientation for the quarry-walk entity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    xCoordinate: dbl(),
    yCoordinate: dbl(),
    zCoordinate: dbl(),
    yawAngle: dbl(),
    spawnEnabled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCameraModeConfig = defineObject({
  apiName: "CameraModeConfig",
  displayName: "Camera Mode Configuration",
  pluralDisplayName: "Camera Mode Configurations",
  description: "Configuration record specifying camera mode, field-of-view, and input wiring parameters for the quarry-walk session.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    modeIdentifier: str(),
    fieldOfViewDegrees: dbl(),
    nearClipDistance: dbl(),
    farClipDistance: dbl(),
    inputWiringEnabled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTerrainAdapterParams = defineObject({
  apiName: "TerrainAdapterParams",
  displayName: "Terrain Adapter Parameters",
  pluralDisplayName: "Terrain Adapter Parameterses",
  description: "Typed scalar export for terrain streaming and water adapter parameters consumed by kami_terrain_scene.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    lodLevel: int(),
    waterSurfaceHeight: dbl(),
    terrainStreamingEnabled: bool(),
    chunkSizeMeters: int(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBiomeSelection = defineObject({
  apiName: "BiomeSelection",
  displayName: "Biome Selection",
  pluralDisplayName: "Biome Selections",
  description: "Record capturing which biome is selected for the quarry-walk session and its associated spawn and terrain constraints.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    biomeIdentifier: str(),
    selectionPriority: int(),
    biomeEnabled: bool(),
    spawnDensityFactor: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPipelineWiringRecord = defineObject({
  apiName: "PipelineWiringRecord",
  displayName: "Pipeline Wiring Record",
  pluralDisplayName: "Pipeline Wiring Records",
  description: "Record documenting the capability-gated wiring between KamiApp, kami_pipelines, and kami_terrain_scene builder calls.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    wiringSequence: int(),
    sourceBuilder: str(),
    targetBuilder: str(),
    wiringActive: bool(),
    wiredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBlueprintContainsSpawn = defineLink({
  apiName: "blueprintContainsSpawn",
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

export const linkBlueprintContainsCamera = defineLink({
  apiName: "blueprintContainsCamera",
  one: {
    object: objQuarryWalkBlueprint,
    metadata: {
      apiName: "cameraConfigs",
      displayName: "cameraConfigs",
      pluralDisplayName: "cameraConfigs",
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

export const linkBlueprintContainsTerrain = defineLink({
  apiName: "blueprintContainsTerrain",
  one: {
    object: objQuarryWalkBlueprint,
    metadata: {
      apiName: "terrainParams",
      displayName: "terrainParams",
      pluralDisplayName: "terrainParams",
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

export const linkBiomeConstrainsSpawn = defineLink({
  apiName: "biomeConstrainsSpawn",
  one: {
    object: objBiomeSelection,
    metadata: {
      apiName: "constrainedSpawns",
      displayName: "constrainedSpawns",
      pluralDisplayName: "constrainedSpawns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSpawnPosition,
    metadata: {
      apiName: "constrainingBiome",
      displayName: "constrainingBiome",
      pluralDisplayName: "constrainingBiome",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTerrainFeedsPipeline = defineLink({
  apiName: "terrainFeedsPipeline",
  one: {
    object: objTerrainAdapterParams,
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
      apiName: "sourceTerrainParams",
      displayName: "sourceTerrainParams",
      pluralDisplayName: "sourceTerrainParams",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionActivateQuarryWalkBlueprint = defineCreateObjectAction({
  objectType: objQuarryWalkBlueprint,
  apiName: "activate-quarry-walk-blueprint",
  displayName: "Activate Quarry Walk Blueprint",
  description: "Sets isActive to true on the target blueprint, enabling it for pipeline execution.",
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
  description: "Sets isActive to false on the target blueprint, disabling it from the active pipeline.",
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

export const actionUpdateSpawnCoordinates = defineCreateObjectAction({
  objectType: objSpawnPosition,
  apiName: "update-spawn-coordinates",
  displayName: "Update Spawn Coordinates",
  description: "Modifies the x, y, z coordinate values on the target spawn position record.",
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

export const actionToggleBiomeSelection = defineCreateObjectAction({
  objectType: objBiomeSelection,
  apiName: "toggle-biome-selection",
  displayName: "Toggle Biome Selection",
  description: "Flips the biomeEnabled boolean on the target biome selection record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    biomeIdentifier: reqStr(),
    selectionPriority: reqInt(),
    biomeEnabled: reqBool(),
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
  description: "Updates the modeIdentifier on the target camera mode configuration to a new named mode.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    modeIdentifier: reqStr(),
    fieldOfViewDegrees: reqDbl(),
    nearClipDistance: reqDbl(),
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
  description: "Updates the lastUpdated timestamp and lodLevel on the target terrain adapter record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    lodLevel: reqInt(),
    waterSurfaceHeight: reqDbl(),
    terrainStreamingEnabled: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
