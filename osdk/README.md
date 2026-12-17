<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-cloud-itonami-numbering — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-numberin-v1`
- **Display Name**: NUMBERING Canonical Taxonomy
- **Verification State**: `confirmed`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.BunruiTaikeiScheme`
- **Cross-Ontology Links (2)**: `numberingToRepositoryAnchor` -> `gov.RepositoryAnchor`, `numberingToCanonicalParent` -> `oac.BunruiTaikeiScheme`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (4)
- `NumberingSchemeEntry` (PK: `schemeEntryId`) — Confirmed canonical scheme entry aligned to oac.BunruiTaikeiScheme (NUMBERING).
- `NumberingConceptNode` (PK: `conceptNodeId`) — Deterministic classification node implementing oac.ContentAddressedArtifact.
- `NumberingCrosswalkEdge` (PK: `crosswalkEdgeId`) — Deterministic typed crosswalk link connecting NUMBERING concepts to external registries.
- `NumberingReceipt` (PK: `receiptId`) — Content-addressed CARv2 / B2 persistence receipt for NUMBERING.
