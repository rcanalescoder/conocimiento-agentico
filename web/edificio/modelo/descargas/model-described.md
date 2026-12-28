# Model 3.0 (under construction), described

Generated from the model and its label dictionaries. The model is under construction and some names may change. A key can be mandatory even when its value is optional. For example, always include the four ratification keys and leave their values empty until ratification.

## Record types

### Purpose (`purpose`)

The project's single document saying what is to be built, for whom and within which limits. Intentions start from it.

- File: `intentions/purpose.md`
- States: Proposed (`proposed`), Ratified (`ratified`)

#### Header

| Label | Identifier | Value required | What it is for |
|---|---|---|---|
| Schema version | `schema-version` | yes | Major version of the model the document was written with (3). It tells which rules are used to read it. |
| Document type | `artifact-type` | yes | Document type. It is a fixed value of the entity and confirms which document the card is. |
| Status | `status` | yes | State of the document in the shared state machine: `proposed` while it is proposed, `ratified` once a person approved it and, where allowed, `deprecated` once withdrawn. The agent only writes `proposed`; ratifying or withdrawing is a person's decision. |
| Owner | `owner` | yes | Person responsible for the document, the one who decides on it. It cannot be an agent. |
| Ratified by | `ratified-by` | conditional | Person who ratified the document. It stays empty while the document is `proposed`. A ratification made under another model is not inherited: migrating empties it and the person ratifies again. |
| Ratified at | `ratified-at` | conditional | Date of the ratification. It stays empty until the document has been ratified. |
| Ratification commit | `ratified-commit` | conditional | Identifier of the commit declared when ratifying: 40 lowercase hexadecimal characters. If the project is inside a Git repository (unless it carries `.sin-comprobar-git`), the checker requires the commit to exist and to contain the document as it was ratified (`name-046`); without Git it warns (`name-047`). Together with the signer and the date it lets the checker detect the reuse of a retired signature (`name-043`). |
| Ratified content fingerprint | `ratified-content` | conditional | Hash `sha256:` of the bytes of the whole document. To compute it the four `ratified-*` fields are emptied and, if there is a `status`, `proposed` and `ratified` count as equivalent. The ratify tool computes it; changing only the signer, the date or the commit does not alter it. If it is missing or does not match when required, the checker gives `name-044` and the viewer removes the padlocks. |

#### Sections

| Label | Identifier | Value required | What it is for |
|---|---|---|---|
| What we want | `what` | yes | What is to be built, in the project's own words. |
| Who it is for | `who` | yes | Who it is for: the people or teams who will use or request it. |
| Limits | `limits` | yes | What is left out or must not be done. |

### Intention (`intention`)

What the person asks for, in their own words, before it becomes a requirement. One intention can give rise to several requirements.

- File: `intentions/{id}.md`
- States: Proposed (`proposed`), Ratified (`ratified`)

#### Header

| Label | Identifier | Value required | What it is for |
|---|---|---|---|
| Schema version | `schema-version` | yes | Major version of the model the document was written with (3). It tells which rules are used to read it. |
| Document type | `artifact-type` | yes | Document type. It is a fixed value of the entity and confirms which document the card is. |
| Identifier | `id` | yes | Identifier `INT-NNNN`, equal to the file name. |
| Status | `status` | yes | State of the document in the shared state machine: `proposed` while it is proposed, `ratified` once a person approved it and, where allowed, `deprecated` once withdrawn. The agent only writes `proposed`; ratifying or withdrawing is a person's decision. |
| Requested by | `requested-by` | yes | Person who made the request. |
| Received at | `received-at` | yes | Date the request arrived. |
| Ratified by | `ratified-by` | conditional | Person who ratified the document. It stays empty while the document is `proposed`. A ratification made under another model is not inherited: migrating empties it and the person ratifies again. |
| Ratified at | `ratified-at` | conditional | Date of the ratification. It stays empty until the document has been ratified. |
| Ratification commit | `ratified-commit` | conditional | Identifier of the commit declared when ratifying: 40 lowercase hexadecimal characters. If the project is inside a Git repository (unless it carries `.sin-comprobar-git`), the checker requires the commit to exist and to contain the document as it was ratified (`name-046`); without Git it warns (`name-047`). Together with the signer and the date it lets the checker detect the reuse of a retired signature (`name-043`). |
| Ratified content fingerprint | `ratified-content` | conditional | Hash `sha256:` of the bytes of the whole document. To compute it the four `ratified-*` fields are emptied and, if there is a `status`, `proposed` and `ratified` count as equivalent. The ratify tool computes it; changing only the signer, the date or the commit does not alter it. If it is missing or does not match when required, the checker gives `name-044` and the viewer removes the padlocks. |
| Ticket | `ticket` | no | Key of the task-tracker ticket that originated the request; empty if there is no ticket. The model does not depend on any particular tracker. |

#### Sections

| Label | Identifier | Value required | What it is for |
|---|---|---|---|
| Request | `request` | yes | The person's words as they arrived, without summarising or correcting. |
| Clarifications | `clarifications` | yes | The agent's questions and the person's answers about the request. It may be empty. |

### Capability (`capability`)

A project topic. The `specs/{name}/` folder groups the requirements for that topic and appears with the first one.

- File: `specs/{name}/`

### Requirement (`requirement`)

Observable behaviour the system must have, with identifier FR-NNN, NFR-NNN or SEC-NNN depending on whether it is functional, quality or security.

- File: `specs/{capability}/{id}.md`
- States: Proposed (`proposed`), Ratified (`ratified`), Deprecated (`deprecated`)

#### Header

| Label | Identifier | Value required | What it is for |
|---|---|---|---|
| Schema version | `schema-version` | yes | Major version of the model the document was written with (3). It tells which rules are used to read it. |
| Document type | `artifact-type` | yes | Document type. It is a fixed value of the entity and confirms which document the card is. |
| Identifier | `id` | yes | Identifier `FR-NNN`, `NFR-NNN` or `SEC-NNN`, equal to the file name without extension. It is kept when the requirement is renamed. |
| Status | `status` | yes | State of the requirement: `proposed` while it is proposed, `ratified` once a person approved it and `deprecated` once a person withdrew it. Allowed steps: no state → `proposed` (the agent or a person); `proposed` → `ratified` (a person, with the full signature); `proposed` → `deprecated` (a person, with author, date and reason); `ratified` → `deprecated` (a person, with the historic signature unchanged, the withdrawal and `replaced-by`). A withdrawn requirement is never reactivated and `ratified` → `proposed` is done only by the migration when it withdraws the signature and the signature is listed in `migration/firmas-retiradas.json`; that technical operation is not an ordinary transition and the agent does not have it. Modifying what is ratified is proposed through a change, raises `version` (it starts at 1) and requires a new human ratification. The checker reads these steps from the document's Git history (`name-089`, `name-090`, `name-091`); without Git it does not evaluate them and warns (`name-094`). The ratify tool only writes what a person has decided. |
| Version | `version` | yes | Positive integer with the current version of the requirement. The template proposes 1. The cases and the inventory entries must refer to that version. The checker does not rebuild the history to know whether it should have been raised. |
| Owner | `owner` | yes | Person responsible for the document, the one who decides on it. It cannot be an agent. |
| Capability | `capability` | yes | Name of the capability it belongs to; equal to that of the `specs/` folder holding the card. |
| Uses terms | `uses-terms` | no | List, possibly empty, of identifiers of glossary terms the requirement uses. It is checked that they exist; the viewer links the requirement to each cited term. |
| Watched values | `watched-values` | yes | List of concrete values the requirement promises (a cap, a threshold, a price). Each entry carries, in this order, `key`, `unit`, `value` and `code`; the unit and the code may be empty, but the four keys are always present. The list is always a list, `[]` when there are no values. It is checked that the key is valid and unique, that the value appears literally in the body and that the `code` path, if given, has the form `path#name` (a relative file path, a single `#` and a name without spaces) and is listed in `is-implemented-by`. If a watched value changes, the requirement's version is raised and it is ratified again. The checker does not compare these values with the cases, the tests or the code. |
| Relations | `relations` | yes | Links of the requirement, written only here: `derives-from` (the intention it comes from, at least one), `is-governed-by` (the decisions that constrain it) and `is-implemented-by` (the code files that fulfil it); the three keys are always present. The targets must exist and, if the requirement is `ratified`, the intentions and decisions it cites must be ratified too. The inverses are computed. |
| Test exemption | `test-exemption` | no | Exemption granted by a person for one version of the requirement: who grants it (`by`, a person, never an agent or a model), since when (`at`), until when (`until`, the same day as `at` or later), for which version (`version`, a positive integer in canonical form: `01` or `1.0` are not version 1) and why (`reason`, one line of text). The key is always in the sheet; without a value it means there is no exemption. It avoids the error of a `ratified` requirement with no protected tests inventory (`name-026`), but only if it is completely valid: the five keys in that order, with valid values, for the requirement's current version, with the requirement ratified and in force at the reference date (`at ≤ date ≤ until`, both ends included). An invalid exemption (the former three-key shape, another version, expired, on an unratified requirement or with any incorrect value) does not exempt and never suppresses the missing-coverage diagnostic; the checker reports its situation (`name-061`). Whether it is in force is judged with the date given by whoever runs it (`--date`, a calendar date; present without a date it is an error); without the option it is not evaluated, a valid exemption exempts with a warning (`name-052`) and the checker does not read the clock. |
| Ratified by | `ratified-by` | conditional | Person who ratified the document. It stays empty while the document is `proposed`. A ratification made under another model is not inherited: migrating empties it and the person ratifies again. |
| Ratified at | `ratified-at` | conditional | Date of the ratification. It stays empty until the document has been ratified. |
| Ratification commit | `ratified-commit` | conditional | Identifier of the commit declared when ratifying: 40 lowercase hexadecimal characters. If the project is inside a Git repository (unless it carries `.sin-comprobar-git`), the checker requires the commit to exist and to contain the document as it was ratified (`name-046`); without Git it warns (`name-047`). Together with the signer and the date it lets the checker detect the reuse of a retired signature (`name-043`). |
| Ratified content fingerprint | `ratified-content` | conditional | Hash `sha256:` of the bytes of the whole document. To compute it the four `ratified-*` fields are emptied and, if there is a `status`, `proposed` and `ratified` count as equivalent. The ratify tool computes it; changing only the signer, the date or the commit does not alter it. If it is missing or does not match when required, the checker gives `name-044` and the viewer removes the padlocks. A `deprecated` document keeps its historical signature, if it had one, and needs no current hash. |
| Deprecated by | `deprecated-by` | no | Person who withdrew the document. It is only filled in when `status` is `deprecated`. |
| Deprecated at | `deprecated-at` | no | Date the document was withdrawn. It is only filled in when `status` is `deprecated`. |
| Replaced by | `replaced-by` | no | Requirement that replaces this one. It is filled in when withdrawing a requirement that was ratified; it may be `none` if there is no replacement. If it is not `none`, it must exist and the chain of replacements cannot form cycles. |
| Deprecation reason | `deprecation-reason` | no | Reason the document was withdrawn, in one line. It is only filled in when `status` is `deprecated`. |

#### Sections

| Label | Identifier | Value required | What it is for |
|---|---|---|---|
| Questions | `questions` | yes | Open questions about the requirement. It may be empty. |

### Case set (`case-set`)

File that gathers the cases of one specific version of a requirement.

- File: `cases/{requirement}.md`
- States: Proposed (`proposed`), Ratified (`ratified`), Deprecated (`deprecated`)

#### Header

| Label | Identifier | Value required | What it is for |
|---|---|---|---|
| Schema version | `schema-version` | yes | Major version of the model the document was written with (3). It tells which rules are used to read it. |
| Document type | `artifact-type` | yes | Document type. It is a fixed value of the entity and confirms which document the card is. |
| Requirement | `requirement` | yes | Requirement the cases belong to; equal to the file name. |
| Requirement version | `requirement-version` | yes | Version of the requirement the cases correspond to; it must match the requirement's when both are readable. |
| Status | `status` | yes | State of the case set: `proposed` or `ratified`. It must match the requirement's. When migrating, the tool sets ratified cases back to `proposed`; the person decides when to ratify them again. |
| Ratified by | `ratified-by` | conditional | Person who ratified the case set. There are four situations: `proposed` (empty signature), `ratified` (full signature), `deprecated` never ratified (empty signature) and `deprecated` previously ratified (the full historic signature, unchanged). The state of the set follows that of its requirement. To tell the two withdrawals apart the checker uses the Git history of the set and, without it, the `replaced-by` of the withdrawn requirement (`name-091`). A historic signature does not authorize reactivating the document: current ratifications stay tied to `ratified-content`. A ratification made under another model is not inherited: migrating empties it and the person ratifies again. |
| Ratified at | `ratified-at` | conditional | Date of the ratification. It stays empty until the document has been ratified. |
| Ratification commit | `ratified-commit` | conditional | Identifier of the commit declared when ratifying: 40 lowercase hexadecimal characters. If the project is inside a Git repository (unless it carries `.sin-comprobar-git`), the checker requires the commit to exist and to contain the document as it was ratified (`name-046`); without Git it warns (`name-047`). Together with the signer and the date it lets the checker detect the reuse of a retired signature (`name-043`). |
| Ratified content fingerprint | `ratified-content` | conditional | Hash `sha256:` of the bytes of the whole document. To compute it the four `ratified-*` fields are emptied and, if there is a `status`, `proposed` and `ratified` count as equivalent. The ratify tool computes it; changing only the signer, the date or the commit does not alter it. If it is missing or does not match when required, the checker gives `name-044` and the viewer removes the padlocks. |

#### Table columns

| Label | Identifier | Value required | What it is for |
|---|---|---|---|
| Identifier | `id` | yes | Append `-C` and two digits starting at `01` to the requirement identifier (`FR`, `NFR` or `SEC`). Start each test name with the full case identifier, for example `FR-001-C01`. |
| Kind | `kind` | yes | Kind of the case. In this model only `value` exists: an example with a concrete input and its expected result. |
| Input | `input` | yes | Situation or input data of the case. |
| Expected result | `expected` | yes | The expected observable result, such as a value, message or state. It must match the inventory and the expected result in the protected test. If the checker cannot read it in the test, it warns that the comparison is still pending. |
| What it settles | `settles` | no | Decision the case settles, if any. It may be empty. |

### Case (`case`)

Makes a situation concrete together with its expected result, which can be expressed with numbers or without them.

- File: lives inside Case set

### Glossary (`glossary`)

File with the business words and their definitions.

- File: `docs/glossary.md`

#### Header

| Label | Identifier | Value required | What it is for |
|---|---|---|---|
| Schema version | `schema-version` | yes | The schema version is 3. Each glossary table must have all twelve columns, including Broader, Related to, Calculation and Unit. Keep the column even if a cell is empty. |
| Document type | `artifact-type` | yes | Document type. It is a fixed value of the entity and confirms which document the card is. |
| Owner | `owner` | yes | Person responsible for the document, the one who decides on it. It cannot be an agent. |
| Ratified by | `ratified-by` | conditional | The person who last ratified the glossary. On ratification the tool fills in `ratified-by`, `ratified-at`, `ratified-commit` and `ratified-content`. Until then the values stay empty. If all ratified terms are withdrawn, the last signature is retained (`name-093`). With Git, the checker compares each ratified term with its content at the recorded commit (`name-092`). The hash covers the normalised content of the whole document. Migration clears the signature. The glossary has no status of its own. |
| Ratified at | `ratified-at` | conditional | Date of the last glossary ratification. Leave the value empty until ratification. Each term has its own status. |
| Ratification commit | `ratified-commit` | conditional | Identifier of the commit declared when ratifying: 40 lowercase hexadecimal characters. If the project is inside a Git repository (unless it carries `.sin-comprobar-git`), the checker requires the commit to exist and to contain the document as it was ratified (`name-046`); without Git it warns (`name-047`). Together with the signer and the date it lets the checker detect the reuse of a retired signature (`name-043`). |
| Ratified content fingerprint | `ratified-content` | conditional | Hash `sha256:` of the bytes of the whole document. To compute it the four `ratified-*` fields are emptied and, if there is a `status`, `proposed` and `ratified` count as equivalent. The ratify tool computes it; changing only the signer, the date or the commit does not alter it. If it is missing or does not match when required, the checker gives `name-044` and the viewer removes the padlocks. The glossary has no `status` of its own: the hash covers all terms at once and is checked when `ratified-by` has a value. |

#### Table columns

| Label | Identifier | Value required | What it is for |
|---|---|---|---|
| Term | `term` | yes | Name of the term as it is said in the project. |
| Identifier | `term-id` | yes | A permanent English identifier such as `celsius-degree`. Start with a lower-case ASCII letter and use groups of lower-case letters and digits separated by single hyphens, up to 40 characters in all. Leave the context out of the identifier. |
| Meaning | `meaning` | yes | What the term means in this project. It is required. If the term is withdrawn (`deprecated`), it starts with the formula “Retired: <reason>.” (a space after the colon, the real reason for the withdrawal and the full stop that closes the formula); the prefix cannot be displaced or left without a reason. `proposed` and `ratified` terms do not carry that formula. A withdrawn row has no withdrawal fields of its own: its signature is the glossary's. |
| Name in code | `code-name` | yes | Exact name the code uses for the term (`deductibleAmount`; several, separated by a comma and a space). A dash (`-`) says the term is not in the code. It is required on every term, ratified or not. The checker looks for the name in `src/` and in the tests: if it does not appear it is an error on a ratified term and a warning on the others. |
| Synonyms | `synonyms` | no | Other names the term is known by, separated by commas. |
| Avoid | `avoid` | no | Names that must not be used for this term, separated by commas. The column is always there; the cell is empty if there are none. |
| Status | `status` | yes | State of the term in the shared state machine. |
| Owner | `owner` | yes | Person responsible for the term. |
| Broader | `broader-term` | no | Identifiers of existing, broader terms. Separate them with commas, semicolons or spaces. Do not form cycles. |
| Related | `related` | no | Identifiers of existing terms that are related without one being broader than the other. Separate them with commas, semicolons or spaces. |
| Calculation | `calculation` | no | How the term is obtained from others: an arithmetic expression (`+ - * /`) with identifiers in square brackets, for example `[celsius-temperature] * 9 / 5 + 32`. References and cycles are checked. Function names (`min`, `max`, `round`) are rejected. |
| Unit | `unit` | no | Unit of the term if it is a quantity (kWh, EUR), with an optional comparison margin after it (`g ±0.5`). The names checker does not interpret the margin or the unit coherence of calculations: it keeps the text as written and that review is left to whoever maintains the glossary. |

### Term (`term`)

Business concept with a stable identifier. It can be written with several words and have several names.

- File: lives inside Glossary
- States: Proposed (`proposed`), Ratified (`ratified`), Deprecated (`deprecated`)

### Decision (`decision`)

Records the chosen alternative, the reason for it and its consequences, with the discarded options (ADR).

- File: `adr/{id}.md`
- States: Proposed (`proposed`), Ratified (`ratified`), Deprecated (`deprecated`)

#### Header

| Label | Identifier | Value required | What it is for |
|---|---|---|---|
| Schema version | `schema-version` | yes | Major version of the model the document was written with (3). It tells which rules are used to read it. |
| Document type | `artifact-type` | yes | Document type. It is a fixed value of the entity and confirms which document the card is. |
| Identifier | `id` | yes | Identifier `ADR-NNN`; the number is the one in the file name. |
| Status | `status` | yes | State of the document in the shared state machine: `proposed` while it is proposed, `ratified` once a person approved it and, where allowed, `deprecated` once withdrawn. The agent only writes `proposed`; ratifying or withdrawing is a person's decision. |
| Owner | `owner` | yes | Person responsible for the document, the one who decides on it. It cannot be an agent. |
| Ratified by | `ratified-by` | conditional | Person who ratified the document. It stays empty while the document is `proposed`. A ratification made under another model is not inherited: migrating empties it and the person ratifies again. |
| Ratified at | `ratified-at` | conditional | Date of the ratification. It stays empty until the document has been ratified. |
| Ratification commit | `ratified-commit` | conditional | Identifier of the commit declared when ratifying: 40 lowercase hexadecimal characters. If the project is inside a Git repository (unless it carries `.sin-comprobar-git`), the checker requires the commit to exist and to contain the document as it was ratified (`name-046`); without Git it warns (`name-047`). Together with the signer and the date it lets the checker detect the reuse of a retired signature (`name-043`). |
| Ratified content fingerprint | `ratified-content` | conditional | Hash `sha256:` of the bytes of the whole document. To compute it the four `ratified-*` fields are emptied and, if there is a `status`, `proposed` and `ratified` count as equivalent. The ratify tool computes it; changing only the signer, the date or the commit does not alter it. If it is missing or does not match when required, the checker gives `name-044` and the viewer removes the padlocks. A `deprecated` document keeps its historical signature, if it had one, and needs no current hash. |
| Deprecated by | `deprecated-by` | no | Person who withdrew the document. It is only filled in when `status` is `deprecated`. |
| Deprecated at | `deprecated-at` | no | Date the document was withdrawn. It is only filled in when `status` is `deprecated`. |
| Replaced by | `replaced-by` | no | Decision that replaces this one. It is filled in when withdrawing a decision that was ratified; it may be `none` if there is no replacement. If it is not `none`, it must exist and the chain of replacements cannot form cycles. |
| Deprecation reason | `deprecation-reason` | no | Reason the document was withdrawn, in one line. It is only filled in when `status` is `deprecated`. |
| Scope | `scope` | no | Scope of the decision: `corporate`, `profile` or `project`. An isolated project writes `project` or leaves it empty. Optional. |
| Scope identifier | `scope-id` | no | Identifier of the scope (for example the `frontend` profile). Empty if `scope` is `project` or empty. Optional. |
| Applies when | `applies-when` | no | Conditions that determine when the decision applies. The key is optional. Write `[]` if it always applies. |
| Authority | `authority` | no | Who can ratify an exception to this decision. The key is optional. Write `[]` if the decision allows no exceptions. |
| Obligation | `obligation` | no | Whether the lower scope must comply with the decision (`mandatory`) or it is only recommended (`recommended`). Optional. |
| Decisions it refines | `refines` | no | Optional list of decisions this one makes concrete, without repeats. Each citation is `ADR-NNN`, `project:ADR-NNN` (resolved in this project; the decision must exist), `corporate:ADR-0003` or `profile/frontend:ADR-0012` (another scope: only its form is checked). |
| Depends on | `depends-on` | no | Optional list of decisions this one presupposes, without repeats. Each citation is `ADR-NNN`, `project:ADR-NNN` (resolved in this project; the decision must exist), `corporate:ADR-0003` or `profile/frontend:ADR-0012` (another scope: only its form is checked). |
| Deviates from | `deviates-from` | no | Optional list of mandatory decisions this one departs from, without repeats; a later version will require a valid exception (hierarchy reserved). Each citation is `ADR-NNN`, `project:ADR-NNN` (resolved in this project; the decision must exist), `corporate:ADR-0003` or `profile/frontend:ADR-0012` (another scope: only its form is checked). |

#### Sections

| Label | Identifier | Value required | What it is for |
|---|---|---|---|
| Context | `context` | yes | The situation that forces the decision. |
| Options | `options` | yes | The options considered, including the discarded ones. |
| Decision | `decision` | yes | What is decided, in terms that can be fulfilled. |
| Consequences | `consequences` | yes | What changes or is lost by deciding this way. |
| How it is checked | `verification` | yes | The test or rule that watches over the decision, with its path. The hook H-09 reads it by its anchor. |

### Decision exception (`decision-exception`)

A record in `adr/exceptions/` that allows a temporary departure from a decision. It gives the reason and the expiry date. Once it expires (`expired`), it is no longer valid.

- File: `adr/exceptions/EXC-{n}.md`
- States: Proposed (`proposed`), Ratified (`ratified`), Expired (`expired`)

#### Header

| Label | Identifier | Value required | What it is for |
|---|---|---|---|
| Schema version | `schema-version` | yes | Major version of the model the document was written with (3). It tells which rules are used to read it. |
| Document type | `artifact-type` | yes | Document type. It is a fixed value of the entity and confirms which document the card is. |
| Identifier | `id` | yes | Identifier `EXC-NNNN`, equal to the file name. |
| Affected decision | `decision` | yes | Affected decision. Each citation is `ADR-NNN`, `project:ADR-NNN` (resolved in this project; the decision must exist), `corporate:ADR-0003` or `profile/frontend:ADR-0012` (another scope: only its form is checked). |
| Scope | `scope` | yes | Where the exception applies: `corporate`, `profile` or `project`. |
| Scope identifier | `scope-id` | no | Identifier of the scope where it applies; empty if the scope is `project`. |
| Status | `status` | yes | `proposed`, `ratified` or `expired`. The `ratified-*` fields may only be empty while it is `proposed`; an expired exception keeps its signature. |
| Ratified by | `ratified-by` | conditional | Person who ratified the exception; empty while `proposed`. |
| Ratified at | `ratified-at` | conditional | Ratification date; empty while `proposed`. |
| Ratification commit | `ratified-commit` | conditional | Commit of the ratified content; empty while `proposed`. |
| Ratified content fingerprint | `ratified-content` | conditional | Hash `sha256:` of the bytes of the whole document. To compute it the four `ratified-*` fields are emptied and, if there is a `status`, `proposed` and `ratified` count as equivalent. The ratify tool computes it; changing only the signer, the date or the commit does not alter it. If it is missing or does not match when required, the checker gives `name-044` and the viewer removes the padlocks. A `deprecated` document keeps its historical signature, if it had one, and needs no current hash. |
| Expires on | `expires-at` | yes | Expiry date of the exception. |

#### Sections

| Label | Identifier | Value required | What it is for |
|---|---|---|---|
| Justification | `justification` | yes | Why the exception is granted. |

### Change (`change`)

While a change is under consideration, `changes/{name}/` may contain just `observed.md`, requests named `external-action-{action}.md`, or both. Once you start the proposal, deltas, plan or tasks, all four documents are required. Archive the change in `changes/archive/{name}/` with its closing record and, where applicable, the execution record.

- File: `changes/{name}/`

### Change proposal (`proposal`)

Card presenting a change: its reason, its scope and the intentions it comes from. The person ratifies it before implementation.

- File: `changes/{name}/proposal.md`
- States: Proposed (`proposed`), Ratified (`ratified`)

#### Header

| Label | Identifier | Value required | What it is for |
|---|---|---|---|
| Schema version | `schema-version` | yes | Major version of the model the document was written with (3). It tells which rules are used to read it. |
| Document type | `artifact-type` | yes | Document type. It is a fixed value of the entity and confirms which document the card is. |
| Identifier | `id` | yes | Name of the change's folder. |
| Status | `status` | yes | State of the document in the shared state machine: `proposed` while it is proposed, `ratified` once a person approved it and, where allowed, `deprecated` once withdrawn. The agent only writes `proposed`; ratifying or withdrawing is a person's decision. |
| Intentions | `intention` | yes | Intentions the change comes from; at least one. |
| Origin (reviews) | `origin` | no | Reviews (`REV-NNNN`) the change comes from; `[]` if it comes from none. Each must exist. Optional. |
| Ratified by | `ratified-by` | conditional | Person who ratified the document. It stays empty while the document is `proposed`. A ratification made under another model is not inherited: migrating empties it and the person ratifies again. |
| Ratified at | `ratified-at` | conditional | Date of the ratification. It stays empty until the document has been ratified. |
| Ratification commit | `ratified-commit` | conditional | Identifier of the commit declared when ratifying: 40 lowercase hexadecimal characters. If the project is inside a Git repository (unless it carries `.sin-comprobar-git`), the checker requires the commit to exist and to contain the document as it was ratified (`name-046`); without Git it warns (`name-047`). Together with the signer and the date it lets the checker detect the reuse of a retired signature (`name-043`). |
| Ratified content fingerprint | `ratified-content` | conditional | Hash `sha256:` of the bytes of the whole document. To compute it the four `ratified-*` fields are emptied and, if there is a `status`, `proposed` and `ratified` count as equivalent. The ratify tool computes it; changing only the signer, the date or the commit does not alter it. If it is missing or does not match when required, the checker gives `name-044` and the viewer removes the padlocks. |

#### Sections

| Label | Identifier | Value required | What it is for |
|---|---|---|---|
| Reason | `reason` | yes | Why the change is proposed. |
| Scope | `scope` | yes | What the change includes and what it does not. |
| Clarifications | `clarifications` | yes | The agent's doubts and the person's answers. It may be empty. |

### Change deltas (`deltas`)

Document with what the change adds, modifies, removes or renames in the requirements, one section per requirement. Once the proposal is ratified, it stays fixed.

- File: `changes/{name}/deltas.md`

#### Sections

| Label | Identifier | Value required | What it is for |
|---|---|---|---|
| Added | `added` | yes | New requirements or elements, with their version, rule and cases; an element that is not a requirement also carries its type (`Elemento:` line). It may be empty. |
| Modified | `modified` | yes | Requirements or elements that change, with their new version, the previous one and their capability; an element also declares its type. It may be empty. |
| Removed | `removed` | yes | Requirements withdrawn, with their previous version, the reason and the replacement. It may be empty. |
| Renamed | `renamed` | yes | Requirements whose title changes without changing their identifier. It may be empty. |

#### Table columns

| Label | Identifier | Value required | What it is for |
|---|---|---|---|
| Identifier | `id` | yes | Append `-C` and two digits starting at `01` to the requirement identifier (`FR`, `NFR` or `SEC`). Start each test name with the full case identifier, for example `FR-001-C01`. |
| Kind | `kind` | yes | Kind of the case. In this model only `value` exists: an example with a concrete input and its expected result. |
| Input | `input` | yes | Situation or input data of the case. |
| Expected result | `expected` | yes | The expected observable result, such as a value, message or state. It must match the inventory and the expected result in the protected test. If the checker cannot read it in the test, it warns that the comparison is still pending. |
| What it settles | `settles` | no | Decision the case settles, if any. It may be empty. |

### Change plan (`plan`)

Free document with the change's implementation plan. Only its existence and its title are checked.

- File: `changes/{name}/plan.md`

### Change tasks (`tasks`)

The change's task list: one line with a `[ ]` or `[x]` checkbox, a number and, optionally in brackets, the requirements it fulfils.

- File: `changes/{name}/tasks.md`

### Closing and evidence (`closing`)

Card that closes a change: how it ended, in which commit and with which command the tests ran, the result per case and what no test checks.

- File: `changes/{name}/closing.md`

#### Header

| Label | Identifier | Value required | What it is for |
|---|---|---|---|
| Schema version | `schema-version` | yes | Major version of the model the document was written with (3). It tells which rules are used to read it. |
| Document type | `artifact-type` | yes | Document type. It is a fixed value of the entity and confirms which document the card is. |
| Identifier | `id` | yes | Name of the change being closed. |
| Closed on | `closed-at` | yes | Date the change was closed. |
| How it ended | `outcome` | yes | How the change ended: `integrated` or `abandoned`. |
| Commit of the tests | `commit` | no | Commit in which the tests were run. Empty only if the change was abandoned before running them. |
| Test command | `test-command` | no | Command the tests were run with. Empty only if the change was abandoned without running them. |
| Test result | `test-result` | no | Result of the tests: `passed` or `failed`. Empty only if the change was abandoned without running them. |
| Execution environment | `environment` | no | Versions of runtime, tool and model with which the tests were run (free content, no grammar). Required in an integrated change. In an abandoned change it may be empty only if it never ran tests: the test record (`commit`, `test-command`, `test-result` and `environment`) is whole or empty, and whole whenever the results table has rows or the change's execution record has results. The key is always in the sheet. |

#### Sections

| Label | Identifier | Value required | What it is for |
|---|---|---|---|
| Test log | `test-log` | yes | Record of the tests that were run. |
| Results by case | `results` | yes | Table of results per case (the model's fixed title in each language): one row per case and test pair, with its result. |
| Decisions I took without ratification | `unratified-decisions` | yes | Decisions the agent took without anybody ratifying them. |
| For the reviewer | `review-notes` | yes | What whoever reviews the change should look at. |
| What no test checks | `untested` | yes | What no test checks. |
| Lessons | `lessons` | yes | What was learned during the change. |

#### Table columns

| Label | Identifier | Value required | What it is for |
|---|---|---|---|
| Case | `case` | yes | Identifier of the case the row refers to, with its requirement prefix (`FR-001-C01`). |
| Test | `test` | yes | Path of the test file that ran the case. |
| Result | `result` | yes | Result of that case and test pair: `passed` or `failed`. |

### Execution evidence (`execution`)

`execution.json` of the change: the planned case and test pairs, the fingerprint of each integrated requirement and each test round with the tree it was run on. The project's test program writes it, not the agent; without it the change cannot be integrated.

- File: `changes/{name}/execution.json`

#### Keys

| Label | Identifier | Value required | What it is for |
|---|---|---|---|
| Format | `format` | yes | Format of the file: `execution-sdd/1`. Fixed value. |
| Commit | `commit` | yes | The commit for this run. The checker allows it to differ from the commit recorded at closing. |
| Integrated tree | `integrated-tree` | yes | Fingerprint of the tree that was integrated: SHA-256 as 64 hexadecimal characters, without the `sha256:` prefix. |
| Plan | `plan` | yes | Planned case and test pairs for the added, modified and renamed requirements, sorted and without repeats. It may be `[]`. |
| Integrated | `integrated` | yes | One entry per requirement of the change, with its fingerprint; sorted by identifier. |
| Runs | `runs` | yes | One entry per test run: `number` (integer, unique and consecutive from 1), `tree` (fingerprint of the tree tested, 64 hexadecimals), `command`, `environment`, `selection` (`all` or the filter expression; non-empty text) and `tests`, in that order. Each result carries `case`, `test`, `result`, `executed` (integer from 0) and `total` (integer from 1), and a case and test pair is not repeated within the run. The list may be empty (`[]`: no creditable run), but the key is always present. Only a run whose `tree` is the `integrated-tree` proves anything; for each pair, the last `passed` or `failed` result of those runs counts, and `skipped` does not credit a result. A record of invalid shape credits nothing. |

#### Each run

| Label | Identifier | Value required | What it is for |
|---|---|---|---|
| Run number | `number` | yes | Number of the round; it starts at 1 and is consecutive. |
| Code tree | `tree` | yes | Fingerprint of the tree the round was run on. Only the one made on the integrated tree counts. |
| Command run | `command` | yes | Command the tests were run with; it cannot be empty. |
| Environment | `environment` | yes | Execution environment; it cannot be empty. |
| Test selection | `selection` | yes | `all` or the filter expression the tests were chosen with. |
| Tests | `tests` | yes | Results of the round, one per case and test pair. |

#### Each test run

| Label | Identifier | Value required | What it is for |
|---|---|---|---|
| Case | `case` | yes | Case checked by the pair. |
| Test | `test` | yes | Test of the pair. |
| Result | `result` | yes | `passed`, `failed` or `skipped`. `passed` requires that all the pair's tests were run. |
| Executed | `executed` | yes | How many of the pair's tests were run. |
| Total | `total` | yes | How many tests the pair has; at least 1. |

### Delivery (`delivery`)

The file `docs/deliveries/{id}.json` (`delivery-sdd/1`) lists the commits, changes and files in a delivery, who owns them, the checks and the approvals.

- File: `docs/deliveries/{id}.json`

#### Keys

| Label | Identifier | Value required | What it is for |
|---|---|---|---|
| Format | `format` | yes | Format of the file: `delivery-sdd/1`. |
| Identifier | `id` | yes | Identifier of the pull request; equal to the file name. |
| Origin | `origin` | yes | Commit of the source branch. |
| Destination | `destination` | yes | Commit of the target branch. |
| Checked | `checked` | yes | Commit the controls were run on and the owners approve. |
| Changes | `changes` | yes | Names of the changes included; each must exist. |
| Files | `files` | yes | Files affected by the delivery. Each one carries, in this order, `path` (a relative file path) and `owner` (the CODEOWNERS owner, which may be a team; never empty). |
| Controls | `controls` | yes | Project controls in their order: the five defaults (`dependencies`, `tests`, `disappeared`, `protected` and `code-without-spec`) plus its own, none repeated. Each control carries, in this order, `control` (a lowercase word with hyphens), `required` (true or false), `result` (`pass`, `fail` or `skipped`) and `reason` (text, which may be `""` when there is no reason). A required one may only pass or be `skipped` with a reason that is not only spaces. |
| Approvals | `approvals` | yes | One approval per owner of affected files, no more and no fewer. Each one carries, in this order, `owner` (an owner from the list of files), `person` (a person, never an agent or a model), `date` (a calendar date) and `commit` (40 lowercase hexadecimal characters, the same as `checked`). A person grants it; the integration tool writes it into the JSON. Two files of the same owner need one approval; an approval from another owner does not cover the one that is missing. |

### Change summary (`change-summary`)

Answer an agent gives in the conversation with what it left staged, unstaged, untracked and the risks. It is not a file: it is checked with `--respuesta` if a conversation-channel contract exists.

- File: Provided in the conversation, with no separate file.

#### Sections

| Label | Identifier | Value required | What it is for |
|---|---|---|---|
| Staged | `staged` | yes | Changes staged in Git: path, kind of change and what changes. |
| Unstaged | `unstaged` | yes | Unstaged changes: path, kind of change and what changes. |
| Not tracked | `untracked` | yes | Untracked files: path, kind of change and what changes. |
| Risks | `risks` | yes | Risks found: type, path and risk. |

### Test (`test`)

Each active test name starts with the full case identifier, for example `FR-001-C01`. The checker compares the values it can read in the assertion with the case input and expected result. If a value is calculated, it warns that the value still needs checking. Tests marked `skip` or `todo` do not count. Run the test to see whether it passes.

- File: `tests/protected/{requirement}.mjs`

### Protected test entry (`protected-test-entry`)

Each entry in `tests/protected-tests.yaml` identifies a requirement, a case, its version, the test, the protected value and the person responsible. Two entries can use the same test. Start the inventory with a comment. Until there are entries, an empty file or `[]` is also valid.

- File: `tests/protected-tests.yaml`

#### Fields of each entry

| Label | Identifier | Value required | What it is for |
|---|---|---|---|
| Requirement | `requirement` | yes | Ratified requirement the test protects. |
| Case | `case` | yes | Specific case of the requirement that the test checks. |
| Version | `version` | yes | Ratified version of the requirement, the one of the entry. |
| Test | `test` | yes | Path to a protected test. An active `test(...)` call must name the case in its title and include an assertion the checker recognises for the input and expected result. |
| Value | `value` | yes | Expected result of the case. It is compared as text with the case cell, once the outer spaces of the cell are removed; spaces kept inside YAML quotes count. The checker examines the test's assertion without running it. |
| Owner | `owner` | yes | Person responsible for the entry. |
| Deliberate failure | `deliberate-failure` | no | If protection was tested, record what was deliberately broken in `change`, the date (YYYY-MM-DD) in `date` and the path of the test that caught it in `detected-by` (the same path as `test`). Omit the whole block if there was no trial. |

### Code (`code-file`)

Application file that implements a requirement.

- File: `src/{name}.mjs`

### Contract (`contract`)

JSON documents in `contracts/` that set out the rules of each contract. Piece contracts are stored separately in `contracts/pieces/`.

- File: `contracts/`

### Piece contract (`piece-contract`)

The contract in `contracts/pieces/{piece}.json` (`piece-contract/1`) defines which findings the piece can report, their columns and order, which files must stay unchanged and how to cover the source. The checker applies the contract to reviews of that piece.

- File: `contracts/pieces/{piece}.json`

#### Keys

| Label | Identifier | Value required | What it is for |
|---|---|---|---|
| Format | `format` | yes | Format of the contract: `piece-contract/1`. |
| Piece | `piece` | yes | Piece the contract belongs to. |
| Piece version | `piece-version` | yes | Version of the piece it was written for. |
| Version | `version` | yes | Version of the contract. |
| Extends | `extends` | yes | Contracts that this piece extends. Include the key at the top level of the contract. |
| Role | `role` | yes | What the piece does. Include the key at the top level of the contract. |
| Reads | `reads` | yes | Sources the piece reads. Include the key at the top level of the contract. |
| Output | `output` | yes | What the piece leaves as its result: the entity, the channel, the path and how it is checked. Its subkeys are below. |
| What does not change | `unchanged` | yes | List of paths the piece must not touch, each with `path` and `except` (a list of excepted paths, which may be `[]`); folders end in `/`. It sits at the root of the contract, not inside `output`. Each review and observation of the piece is compared with its own `base-commit` in Git; those that share piece, change and base are checked together. Modified, deleted, renamed (both paths) and new untracked files count. Unless declared, the output of the group, `docs/term-mappings.md` and the change's `observed.md` are excepted; the rest of `changes/` stays protected. A touched path is reported once. With no repository or no base commit, a warning is given and the protection is not reported as verified. |
| Rules | `rules` | yes | Rules for this piece. Include the key at the top level of the contract. |
| Example | `example` | yes | Example of how to use this piece. Include the key at the top level of the contract. |

#### Output

| Label | Identifier | Value required | What it is for |
|---|---|---|---|
| Output entity | `entity` | yes | Entity of the model the output is emitted as (for example `review`). |
| Channel | `channel` | conditional | Output channel. The default is `file`. For `change-summary`, specify `conversation`. For `file` or `both`, include `path` and `source`. |
| Path | `path` | conditional | Path required for file output. In a review path, `{REV}` stands for the review identifier, for example `REV-0001`. |
| Finding types | `finding-types` | no | Optional list of finding types. Each entry gives the code, the name in both languages and when to use it. |
| Extra columns | `extra-columns` | no | Columns the piece adds to the findings table, right after `Proposal` and before `Status`, in the declared order. Each one carries `anchor` (kebab-case, colliding with no other column), `es` and `en` (the two titles; the table uses the project language), `type` (`text`, `number`, `integer` or `location`) and `required` (boolean). The cells of each row meet their type and are not empty if the column is required. With no added columns (`[]` or the key absent) the table is the common one. |
| Extra sections | `extra-sections` | no | Optional list of extra sections the output may include. |
| Unit | `unit` | no | How the unit of a finding is obtained for `alcance/cobertura`: by default the path in the `Where` cell (`Dónde` in Spanish), without line or name. |
| Sort by | `sort-by` | no | List of criteria (column, comparator and direction) by which the findings table is ordered; if not met, `tabla/orden`. |
| Consistency checks | `consistency-checks` | no | List of `if` → `then` implications between columns of the same row. Each expression is `<column> <operator> [operand]`: the column is resolved by its anchor or its Spanish or English title (added columns too) and the operator is one of `=`, `!=`, `in [a, b]`, `empty`, `non-empty`, `starts-with` and `ends-with`. If `if` holds in a row and `then` does not, that row is reported; if `if` is false nothing is required. The finding type accepts its code and its name. With finding types, the contract carries the `other` type, the added column `reason` and the implication `Type = other` → `Reason non-empty`. |
| Source | `source` | conditional | Report from which it is deduced that the piece worked. Required with channel `file` or `both`: without it, or invalid, the contract gives `json/forma` and is ignored. With the report present and the output missing, `salida/falta`. |
| Coverage | `coverage` | no | List of rules saying how the table covers the source elements (for example, one finding per surviving mutant), with their cardinality. If not met, `salida/cobertura`. |
| Activation | `activation` | no | Optional, only with channel `file` or `both` (invalid with `conversation`). `source` by default: it is enough that the report exists. With `piece`, `--piece ID` requires both the report and the output. |

### Review (`review`)

What a reviewing agent found in a piece: the reviewed scope, a table of findings, optional term pairs, open questions and the units with no findings.

- File: `docs/reviews/REV-{n}.md`

#### Header

| Label | Identifier | Value required | What it is for |
|---|---|---|---|
| Schema version | `schema-version` | yes | Major version of the model the document was written with (3). It tells which rules are used to read it. |
| Document type | `artifact-type` | yes | Document type. It is a fixed value of the entity and confirms which document the card is. |
| Identifier | `id` | yes | Identifier `REV-NNNN`, equal to the file name. |
| Piece | `piece` | no | The single piece reviewed. It need not be among the pieces installed in the project (`pieces` in `agent-knowledge.json`). It goes with `piece-version`; if the review covers several elements it stays empty and the `pieces` list of this same header is used, never both at once. |
| Piece version | `piece-version` | no | Version of the piece reviewed, on one line. It goes with `piece`; it stays empty if the `pieces` list is used. It need not still be installed. |
| Pieces | `pieces` | no | Always include the `pieces` key. For a single piece, leave it empty and fill in `piece` and `piece-version`. For several items, leave those two keys empty and list each item with its `type`, `id` and `version`. In that case no piece contract applies. |
| Base commit | `base-commit` | yes | Commit examined in the review. |
| Change | `change` | no | Change the review belongs to, open or archived; empty if it belongs to none. |

#### Sections

| Label | Identifier | Value required | What it is for |
|---|---|---|---|
| Scope | `scope` | yes | The units reviewed, one per line in the form `- <unit>` (also under “No findings”; both titles are kept even without units). The unit of a finding is by default the path of `Where`, without the line or name after `:` or `#`; the contract may take the cell of another column (`from-column`) or the whole location (`as: location`), one modality only. The findings and “No findings” share no unit and together cover the scope exactly; every unit left uncovered, repeated, outside the scope or in both sets is reported. |
| Findings | `findings` | yes | Table of findings (identifier, type, where, what it affects, finding, proposal and state). The agent writes them and a person decides their state. |
| Term pairs | `pairs` | no | Optional. Table of glossary term pairs the reviewer compares, with ten columns in this order: identifier, finding, term A, term B, relation, inputs, value A, value B, margin and example. If the section exists the whole table is validated, even with no rows. The pair identifier is `REV-NNNN-Pnn`, of the current review, unique and consecutive from `P01` (up to `P99`), whatever their order. The finding is `REV-NNNN-Hnn` of a row of this review's findings table or `-`. Both terms are global glossary identifiers, with no context prefix. The relation is `exact`, `broader`, `narrower`, `related` or `distinct`. The inputs are `term=number` separated by `;` (with an optional space after it) or `-` if there are none. Value A and value B, when given, are exact decimals of the language (comma in Spanish, point in English). The margin is always empty, even without `0`: the margin belongs to the term's unit. The example is required when Value A and Value B are both empty. |
| Questions | `questions` | yes | Questions left open, each ending in `?`. |
| No findings | `no-findings` | yes | Units of the scope with no findings, one per line. It may be empty. |

### Observation (`observation`)

Behaviour the code already has before it is specified, inside a change (`observed.md`): each row declares the observed values and where they can be seen. It is always `proposed`.

- File: `changes/{name}/observed.md`
- States: Proposed (`proposed`)

#### Header

| Label | Identifier | Value required | What it is for |
|---|---|---|---|
| Schema version | `schema-version` | yes | Major version of the model the document was written with (3). It tells which rules are used to read it. |
| Document type | `artifact-type` | yes | Document type. It is a fixed value of the entity and confirms which document the card is. |
| Piece | `piece` | yes | Piece that made the observation. |
| Piece version | `piece-version` | yes | Version of that piece. |
| Base commit | `base-commit` | yes | Commit the observation was made on. |
| Change | `change` | yes | Change it belongs to; equal to the folder name, open or archived. |
| Status | `status` | yes | Always `proposed`: an observation is not ratified. |

#### Sections

| Label | Identifier | Value required | What it is for |
|---|---|---|---|
| Observed behaviour | `behaviors` | yes | Table of observed behaviours (`OBS-NNN`, unique across the project), with evidence, source, state and, where applicable, values, order and result. It may be empty. |
| Questions | `questions` | yes | Table of the observation's open questions, each ending in `?`. It may be empty. |
| Out of scope | `out-of-scope` | yes | What is outside the observation. It may be empty. |

### Term correspondences (`term-mappings`)

The file `docs/term-mappings.md` proposes matches between terms in two vocabularies. The person responsible for the target vocabulary decides whether to accept them.

- File: `docs/term-mappings.md`

#### Table columns

| Label | Identifier | Value required | What it is for |
|---|---|---|---|
| Pair ID | `pair-id` | yes | Local pair identifier in the `PC` sequence, for example `P01`. |
| Finding | `finding` | yes | Finding of a review the pair comes from; in this document always `-`. |
| Term A | `term-a` | yes | First term, by its global identifier without context prefix. |
| Term B | `term-b` | yes | Second term of the pair. |
| Relation | `relation` | yes | Relation between the two terms: `exact`, `broader`, `narrower`, `related` or `distinct`. |
| Inputs | `inputs` | yes | Input values from which each side of the pair is computed. |
| Value of A | `value-a` | no | Value the first term produces with the given inputs. Optional. When present, it is an exact decimal of the language, with the same definition as Value B: a decimal comma in Spanish and a decimal point in English, no `+` sign, no leading zeros, no exponents or thousands separators. |
| Value of B | `value-b` | no | Value the second term produces with the given inputs. Optional. When present, it is an exact decimal of the language: an integer, negative, zero or with a decimal part of any number of digits, with a comma in Spanish and a point in English; no `+` sign, no leading zeros, no incomplete decimal part, no exponents or thousands separators and no `NaN` or infinities. It is kept with its full precision: it is never converted to a floating-point number. |
| Margin | `margin` | no | Always leave this cell empty. Specify the margin in the Unit column of the glossary term. |
| Example | `example` | no | Qualitative example; required if Value A and Value B are empty. |

### Experiment (`experiment`)

Card of an experiment: which hypothesis it tests, which variants, with which bench and conditions, how to reproduce it and what came out. It carries the fingerprint of its material once done.

- File: `docs/experiments/EXP-{n}/sheet.md`
- States: Planned (`planned`), Done (`done`), Abandoned (`abandoned`)

#### Header

| Label | Identifier | Value required | What it is for |
|---|---|---|---|
| Schema version | `schema-version` | yes | Major version of the model the document was written with (3). It tells which rules are used to read it. |
| Document type | `artifact-type` | yes | Document type. It is a fixed value of the entity and confirms which document the card is. |
| Identifier | `id` | yes | Identifier `EXP-NNNN`, equal to the folder name. |
| Status | `status` | yes | `planned`, `done` or `abandoned`. It does not use the agreement states. |
| Owner | `owner` | yes | Who ran it; it may be an agent. |
| Reviewed by | `reviewed-by` | no | Who reviewed it and which part; it may be an agent. Empty if nobody has reviewed it. |
| Hypothesis for | `hypothesis-for` | yes | A single identifier, without spaces, of the review (`REV-0001` to `REV-9999`), the decision (`ADR-001` to `ADR-999`) or the change (its canonical name) the experiment serves. The form of each alternative is checked; existence is not required. |
| Base commit | `base-commit` | yes | Commit the experiment was run on. |
| Material | `material` | no | Folder with the experiment's material, relative to the project root. Required with a value if `done`; it may be empty in the other states. |
| Material SHA-256 | `material-sha256` | no | SHA-256 fingerprint (64 lowercase hexadecimals, without the `sha256:` prefix) of the experiment's material: for each file in the `material` folder, a line with its SHA-256, two spaces, its relative path and a line break; the lines are sorted by the bytes of the path, without `.git` or `node_modules`, and the fingerprint is the SHA-256 of the set. Required with a value if the experiment is `done`; empty in the other states. The checker recomputes it: the material not being in the tree, the path not being readable or the recomputed fingerprint being different is a warning (`name-062`); it being missing or malformed, an error. |

#### Sections

| Label | Identifier | Value required | What it is for |
|---|---|---|---|
| Hypothesis | `hypothesis` | yes | What is to be checked. |
| Variants | `variants` | yes | The variants compared. |
| Test bench | `test-bench` | yes | The bench or test cases used. |
| Conditions | `conditions` | yes | Conditions under which it was run. |
| How to reproduce it | `reproduction` | yes | How to repeat the experiment. |
| Results | `results` | yes | What came out. Required with content if the experiment is `done` (`experimento/incompleto`). |
| Limits | `limits` | yes | What the experiment does not prove. Required with content if it is `done`. |
| Fingerprint | `fingerprint` | no | Optional. Fingerprint of the material. |

### Handover (`handover`)

Document leaving the state of the work for the next session: what is approved, what awaits ratification, where things stood and, optionally, the assignment and its consumption.

- File: `docs/handover.md`

#### Sections

| Label | Identifier | Value required | What it is for |
|---|---|---|---|
| Approved | `approved` | yes | What is already approved. It may be empty. |
| Pending | `pending` | yes | What awaits ratification. It may be empty. |
| Where to continue | `where-to-continue` | yes | Where the work stood and what comes next. |
| Assignment | `assignment` | no | Optional. If it exists, it appears once, right after “Where to continue” and before the free sections, with exactly five consecutive lines, with none in between and in this order: the assignment, its limit, what has been used (confirmed only), the last confirmed effect and the doubtful effects. Each label is the one of the document's language and is followed by `: `. Quantities are an exact decimal (comma in Spanish, point in English; no sign, no leading zeros, no thousands or exponents) and a unit without spaces, and the unit of what was used is literally the one of the limit. Each doubtful effect has three non-empty parts, `operation — reference — how to check it`, and entries are separated with ` ; `; doubtful effects are not added to what was used. A badly written line or a different unit rejects the handover (`relevo/consumo`); using more than the limit, with both quantities valid and of the same unit, only gives a warning (`relevo/excedido`); using exactly the limit is valid. |

### Logbook (`logbook`)

Project diary: one entry per date with the request that originated it, what was decided and the assumptions. Dates are in non-decreasing order.

- File: `logbook.md`

### Project agentic knowledge (`agent-knowledge`)

`agent-knowledge.json` at the root: it declares the project's language and model version, the identifier count and the installed catalogue pieces, with their fingerprint.

- File: `agent-knowledge.json`

#### Keys

| Label | Identifier | Value required | What it is for |
|---|---|---|---|
| Language | `language` | yes | Language of the project headings and labels (`es` or `en`). Paths, keys and technical values are the same in both languages. |
| Model version | `model-version` | yes | The exact version in `method/model.json`. If you migrate the project, the migration report records its original version. |
| Last numbers used | `sequences` | yes | Identifier count: the highest number given in each sequence that has a count (cases, per requirement; `REV` and `OBS` are optional). Whoever creates a card raises it in the same commit. |
| Catalog | `catalog` | yes | Address of the catalogue index the pieces were installed from. Fixed value. |
| Version | `version` | yes | Catalogue edition used, for example `1.0.20`. |
| Catalog hash | `catalog-hash` | yes | Fingerprint the catalogue index gives for that edition. |
| Installed pieces | `pieces` | yes | If `pieces` has any entries, the first identifies the prompt used and has `path: null`. Use `P-150` to get started. If you followed a guide directly, you can also record `P-142` for a new application or `P-143` for an existing one. Then list the hooks (`H-`) and skills (`S-`) in ascending order of the UTF-8 bytes of their identifiers, without duplicates. Each entry contains `id`, `version`, `hash`, `path` and `adapted`, in that order. Always use the catalogue hash for that version and set `adapted: true` if you adapted the piece. Give the relative path of each copy. If both `AGENTS.md` and `CLAUDE.md` exist, record each skill once under `.agents/skills/` and each hook where you installed it. The `pieces` key is required and accepts `[]`. |
| Vocabularies | `vocabularies` | no | Optional. External vocabularies cited from the glossary, sorted by context. Only their form is checked. |

#### Data for each piece

| Label | Identifier | Value required | What it is for |
|---|---|---|---|
| Piece identifier | `id` | yes | Identifier of the piece: `P-NNN` (request), `H-NN` (hook) or `S-name` (skill). |
| Piece version | `version` | yes | Version of the installed piece. |
| Piece hash | `hash` | yes | Fingerprint the catalogue gives for that piece and version, also if the copy has been adapted. |
| Piece path | `path` | conditional | Always include the `path` key. Give the path to each installed copy. For a prompt, which you use without copying it, use the JSON value `null`. |
| Adapted to the project | `adapted` | yes | `true` if the project's copy differs from the catalogue's. |

#### Vocabulary

| Label | Identifier | Value required | What it is for |
|---|---|---|---|
| Context | `context` | yes | Name of the external vocabulary's context: it starts with a lower-case letter and continues with lower case, digits and hyphens. |
| Origin | `origin` | yes | Where the vocabulary comes from. |
| Vocabulary revision | `revision` | yes | Commit of the vocabulary revision that was used. |

### Folder note (`folder-note`)

The `README.md` file describes what the folder contains. Use the folder path as the heading (for example, `# specs`), leave a blank line and add one line of description.

- File: `{folder}/README.md`

## Optional documents and commands

Projects include the items they need. The sections guide the writing. The checker validates the structure of the policy, the commands and the protected test trial.

- Folders that retain their names at the project root: `.claude`, `.github`, `.agents`, `.codex`
- Files at the project root: `AGENTS.md`, `CLAUDE.md`, `.gitignore`, `Jenkinsfile`
- Markers for the last successful test run (H-03) (`.claude`, `.codex`): `.pruebas-pasadas`, `.tests-passed`
- Documents with no fixed format: `docs/testing-guide.md`, `docs/security.md`, `docs/trials.md`, `docs/project-catalogue.md`, `docs/value-map.json`, `docs/value-map.html`, `docs/manual/summary.md`, `docs/manual/user-guide.md`, `docs/manual/maintenance.md`, `docs/manual/`
- Release notes: `docs/releases/{version}.md`
- Scenarios: `tests/{name}.feature`
- The checker skips model materials and temporary files: `docs/model/`, `throwaway/`

### Domain model (`domain-model`)

Use glossary terms to explain what each concept represents and which rules require several values to change together.

- File: `docs/domain-model.md`
- Written by: `agent`, `person`
- Related to:
  - `uses-glossary-terms` → `glossary`. Each domain concept is explained using terms already defined in the glossary.
  - `cites-requirement` → `requirement`. Rules that require several values to change together are agreed in the requirements.

- `concepts` — Entities and value objects. Distinguish things that keep their identity from those compared by value.
- `identity-and-units` — Identity and units. Specify what identifies each entity and the units used for measurements.
- `aggregates` — Aggregates, roots and rules. Group data that must change together and explain which rules the root enforces.
- `questions` — Open questions. Record questions that could still change the model.

### Working method (`method`)

Define the terms used in the method, how a change progresses and who proposes, checks and approves each step.

- File: `docs/method.md`
- Written by: `agent`, `person`
- Related to:
  - `complements-glossary` → `glossary`. Terms used in the method are defined here; business terms belong in the glossary.
  - `describes-change` → `change`. Explains the steps a change goes through and who approves each one.
  - `describes-commands` → `commands`. The commands run the steps the method describes.

- `vocabulary` — Method vocabulary. Explain what the terms used in the method mean in this project.
- `workflow` — How a change progresses. Trace a request from its initial proposal through verification to archiving.
- `responsibilities` — Responsibilities. Distinguish the tasks the agent performs from the decisions a person makes.

### Architecture (`architecture`)

Map the parts of the existing application. Distinguish observations in the code from assumptions and link each decision to its check.

- File: `docs/architecture.md`
- Written by: `agent`, `person`
- Related to:
  - `locates-code` → `code-file`. Locates each part of the application in the code that contains it.
  - `cites-decision` → `decision`. Links the decisions that explain why the application is organised this way.
  - `is-mapped-by` → `structure`. The folder map says which folder holds each part, in a format a program can read.
  - `cites-observation` → `observation`. Behaviour seen in the code but not yet agreed is recorded as an observation.

- `parts` — Map of application parts. Identify each part of the existing application and its purpose.
- `dependencies` — Dependencies. Show which part calls which and what each needs to run.
- `deployment` — Deployment. Explain where each part runs and how it starts.
- `data-flows` — Data leaving the system. Identify the data sent, its destination and the reason for sending it.
- `checks` — Decisions and checks. Link each decision to the check that detects a breach.
- `assumptions` — Assumptions to confirm. State what has been inferred and how it could be confirmed.

### Constitution (`constitution`)

Pair each project rule with the check that enforces it. List proposed rules that still lack a check separately.

- File: `docs/constitution.md`
- Written by: `agent`, `person`
- Related to:
  - `follows-decision` → `decision`. A project rule comes from a decision someone made. The document does not record which one.
  - `is-guarded-by-policy` → `integration-policy`. The integration policy can require a person to review changes to these rules. This is written in the policy, not here.
  - `cites-test` → `test`. Each rule is listed next to the test or check that detects a breach.

- `rules-and-checks` — Rules and checks. Pair each rule with the test or check that detects a breach.
  - `rule` — Rule
  - `check` — Check
- `unverified-rules` — Rules awaiting checks. List proposals that still lack an agreed check separately.

### Folder map (`structure`)

Identify the folders that belong to each part and the functions that one part calls in another.

- File: `contracts/structure.json`
- Written by: `agent`, `person`
- Related to:
  - `maps-parts` → `architecture`. The parts are those described in the architecture document.
  - `lists-contract-calls` → `contract`. Records which functions one part uses from another; the contract sets how to call them.
  - `maps-code` → `code-file`. Shows which code folders belong to each part.

- `parts` — Part and source folders (`part`, `folders`)
- `calls` — Caller, provider, function and parameters (`from`, `to`, `function`, `parameters`)

### Lessons learnt (`lessons`)

Gathers what was learnt when closing a change or correcting a conversation, with the cases where it holds and the proposed correction to a rule, specification or piece of code. Each lesson is an entry with its fields and its three sections.

- File: `docs/lessons.md`
- Written by: `agent`, `person`
- Related to:
  - `comes-from-logbook` → `logbook`. The lesson states the day and conversation it came from; the logbook keeps what happened in that session.
  - `comes-from-change` → `change`. When a change is closed, what it taught is recorded with the evidence for it.
  - `leads-to-requirement` → `requirement`. Once the person confirms the lesson, its rule moves to where it applies, such as a requirement, a test or an agent instruction.

- `status` — Status. pending | applied | discarded
- `kind` — Kind. experience | rule confirmed by the person
- `origin` — Date and source. [day, and the change, incident or conversation]
- `destination` — Destination. [rule, test, hook, skill or instruction where it is applied, with its commit; empty while pending]
- `applies-when` — Applies when. [cases like the one seen]
- `not-when` — Does not apply when. [different cases; if unknown, write “only seen in this case”]
- `evidence` — Observation and evidence. Describe what happened and link to the test or record that shows it. If it is something the person said, quote their words. If only the agent remembers it, say so.
- `lesson` — What we learnt. Explain what was tried, what did not help and what worked.
- `action` — Proposed change. Say what you would change and how you would check the outcome. When a lesson is withdrawn, the reason and which one replaces it.

### Integration policy (`integration-policy`)

Define the checks for the exact commit to be integrated. The three keys hold lists of test paths, file or folder paths and reasons to stop work, respectively.

- File: `docs/integration-policy.yaml`
- Written by: `agent`, `person`
- Related to:
  - `can-block-delivery` → `delivery`. States which changes stop the delivery until a person looks at them.
  - `requires-listed-test` → `protected-test-entry`. The tests that must pass before merging are in the protected test inventory.
  - `guards-constitution` → `constitution`. Can list the project rules among the files a person reviews before merging.

- `required-tests` — Mandatory tests
- `human-review-paths` — Paths requiring human review
- `blocking-changes` — Changes that stop work

### Recovery drill (`recovery`)

Compare the data the application stores with the contents of the backup and record the result of restoring it in isolation.

- File: `docs/recovery.md`
- Written by: `agent`, `person`
- Related to:
  - `covers-stored-data` → `architecture`. The data to be recovered is the data the architecture says is stored.
  - `records-drill` → `logbook`. The logbook may record the date and outcome of the recovery drill.

- `stored-data` — Stored data. Identify what the application stores and what a failure would put at risk.
- `backup-coverage` — Backup coverage. Specify what the backup includes and what must be obtained separately.
- `restoration` — Restoration procedure. Give the steps to restore into a clean environment and verify the result.
- `last-drill` — Last drill. Record the date, what was recovered and any problems encountered.

### Characterisation tests (`characterisation`)

Record what the code does today with fixed inputs. This behaviour has yet to be agreed and these tests stay out of the protected test inventory.

- File: `tests/characterisation/`
- Written by: `agent`
- Related to:
  - `reproduces-observation` → `observation`. Uses fixed inputs to reproduce what an observation says the code does.
  - `records-code-version` → `code-file`. Records which version of the code produced the results.

- `version-and-environment` — Version and environment. Identify the version observed and its runtime environment.
- `inputs` — Fixed inputs. Fix the inputs and conditions so the test can be repeated.
- `observations` — Observed results. Record the current output without treating it as agreed behaviour.
- `variations` — Variations between runs. Compare several runs and record any differences.

### External action request (`external-action`)

Keep one request per action in the change folder. A person decides whether to carry it out. List missing permissions without including credentials.

- File: `changes/{name}/external-action-{action}.md`
- File when the change is archived: `changes/archive/{name}/external-action-{action}.md`
- Written by: `agent`
- Related to:
  - `belongs-to-change` → `change`. The request is kept in the folder of the change that needs it.
  - `follows-proposal` → `proposal`. The reason for the action rests on what the change proposes.
  - `is-noted-in-handover` → `handover`. If the action is waiting for permission, the handover tells the next session.

- `action` — Requested action. Describe what a person needs to do outside the project.
- `destination` — Destination. Identify the recipient or the system where the action would take place.
- `content` — Exact content. Include the text or data the person needs to review before acting.
- `reason` — Reason. Explain why the change depends on this action.
- `missing-permissions` — Missing permissions. State what authorisation or access is still needed.

### Root commands (`commands`)

Commands you run from the project root. Each project has only the ones it needs. Use `integrate` only if the project has no remote. Each command is an executable file without an extension whose first line starts with `#!`.

- File: `./`
- Written by: `agent`, `person`
- Related to:
  - `follows-method` → `method`. Each command runs a step already described in the method.
  - `runs-policy-checks` → `integration-policy`. The check command runs the tests the policy requires before merging.
  - `runs-listed-tests` → `protected-test-entry`. The check command includes the protected tests listed in the inventory.

- `check` — Run the checks and tests
- `approve` — Record human approval
- `check-model` — Check the project model
- `start` — Start the application
- `stop` — Stop the application
- `integrate` — Integrate locally when there is no remote

## Relations

| From | Relation | To | How it is recorded |
|---|---|---|---|
| Requirement | derives from (`derives-from`) | Intention | written in the source record |
| Intention | gives rise to (`gives-rise-to`) | Requirement | calculated, never written |
| Requirement | is governed by (`is-governed-by`) | Decision | written in the source record |
| Decision | governs (`governs`) | Requirement | calculated, never written |
| Requirement | is implemented by (`is-implemented-by`) | Code | written in the source record |
| Code | implements (`implements`) | Requirement | calculated, never written |
| Requirement | uses (`uses-terms`) | Term | written in the source record |
| Term | is used by (`is-used-by`) | Requirement | calculated, never written |
| Case | is a case of (`is-case-of`) | Requirement | written in the source record |
| Requirement | has case (`has-case`) | Case | calculated, never written |
| Test | cites case (`cites-case`) | Case | read from the test |
| Case | is cited by test (`is-cited-by-test`) | Test | calculated, never written |
| Protected test entry | protects requirement (`protects-requirement`) | Requirement | written in the source record |
| Requirement | is protected by (`is-protected-by`) | Protected test entry | calculated, never written |
| Protected test entry | protects case (`protects-case`) | Case | written in the source record |
| Case | is protected by entry (`is-protected-by-entry`) | Protected test entry | calculated, never written |
| Protected test entry | uses test (`uses-test`) | Test | written in the source record |
| Test | is used by entry (`is-used-by-entry`) | Protected test entry | calculated, never written |
| Term | is calculated from (`is-calculated-from`) | Term | written in the source record |
| Term | contributes to (`contributes-to`) | Term | calculated, never written |
| Term | is narrower than (`is-narrower-than`) | Term | written in the source record |
| Term | is broader than (`is-broader-than`) | Term | calculated, never written |
| Term | is related to (`is-related-to`) | Term | written in the source record |
| Change proposal | comes from (`is-motivated-by`) | Intention | written in the source record |
| Intention | gives rise to the proposal (`motivates`) | Change proposal | calculated, never written |
| Review | is a review of (`is-review-of`) | Change | written in the source record |
| Change | has the review (`has-review`) | Review | calculated, never written |
| Observation | is an observation of (`is-observation-of`) | Change | written in the source record |
| Change | has the observation (`has-observation`) | Observation | calculated, never written |
| Change proposal | originates from (`originates-from`) | Review | written in the source record |
| Review | is the origin of (`is-origin-of`) | Change proposal | calculated, never written |
| Decision exception | is an exception to (`excepts-decision`) | Decision | written in the source record |
| Decision | has the exception (`has-exception`) | Decision exception | calculated, never written |
| Delivery | delivers (`delivers-change`) | Change | written in the source record |
| Change | is delivered in (`is-delivered-by`) | Delivery | calculated, never written |
