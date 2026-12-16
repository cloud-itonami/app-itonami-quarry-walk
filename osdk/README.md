<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-quarry-walk — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-quarry-walk-v1`
- **Display Name**: Quarry Walk Configuration Contract
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `quarryWalkConfigurationToRepositoryAnchor` -> `gov.RepositoryAnchor`, `quarryWalkConfigurationToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `QuarryWalkBlueprint` (PK: `entityId`) — Top-level configuration contract for the quarry-walk game, restored from the legacy kami-engine Rust crate as part of the clj-wgsl migration.
- `BiomeSelection` (PK: `entityId`) — Typed scalar record governing which biome the quarry-walk scene renders, replacing open-ended host map exposure.
- `CameraModeConfig` (PK: `entityId`) — Typed scalar record for camera mode assignment, replacing the legacy wasm-bindgen camera/input wiring.
- `TerrainAdapterParams` (PK: `entityId`) — Typed scalar record for terrain and water adapter parameters consumed by kami_pipelines.
- `SpawnPosition` (PK: `entityId`) — Typed scalar record for the player spawn coordinate, preserving portable configuration without exposing an open-ended host map.
- `PipelineWiringRecord` (PK: `entityId`) — Record tracking the capability-gated wiring between KamiApp, kami_pipelines, and kami_terrain_scene builder calls.
