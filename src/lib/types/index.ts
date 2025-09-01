export type ResolvedPageParams = string[];

export interface PageParams {
  params: Promise<{ slug: ResolvedPageParams }>;
}
