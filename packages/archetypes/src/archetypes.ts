import { RuleEntry, RuleModule } from "@monorepolint/config";
import { ArchetypesImpl } from "./ArchetypesImpl.js";

export type ArchetypeConfig = Record<string, any>;

export interface Archetypes {
  addArchetype(
    name: string,
    packages: string[],
    options: ArchetypeConfig,
  ): Archetypes;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  buildRules(): RuleModule<any>[];
}

export type ArchetypeRulesProvider<T extends ArchetypeConfig> = (
  shared: Pick<
    RuleEntry,
    "includePackages" | "excludePackages"
  >,
  options: T,
  // `any`, not `unknown`: RuleModule's options type is contravariant (through
  // validateOptions), so RuleModule<SomeOptions> is not a RuleModule<unknown>.
  // This matches Config["rules"].
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
) => RuleModule<any>[];

export interface ArchetypesOptions<T extends ArchetypeConfig> {
  unmatched: T | "skip" | "error";
}

export function archetypes<T extends ArchetypeConfig>(
  rulesProvider: ArchetypeRulesProvider<T>,
  options: ArchetypesOptions<T>,
) {
  return new ArchetypesImpl(rulesProvider, options);
}
