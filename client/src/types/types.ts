export type Status = 'good' | 'partial' | 'bad';

export type CheckValue = 'yes' | 'no' | 'na';

export type Stats = {
  total: number;
  good: number;
  partial: number;
  bad: number;
};

export type Category = {
  id: number;
  slug: string;
  name: string;
};

export type ExamplePhoto = {
  id: number;
  url: string;
  altText: string | null;
};

export type Example = {
  id: number;
  slug: string;
  title: string;
  description: string;
  address: string;
  photoUrl: string;
  altText: string | null;
  photos: ExamplePhoto[];
  website: string | null;
  instagram: string | null;
  phone: string | null;
  entrance: CheckValue;
  handrails: CheckValue;
  width: CheckValue;
  threshold: CheckValue;
  door: CheckValue;
  callButton: CheckValue;
  status: Status;
  category: Category;
  reactions: number;
  mapsUrl: string;
};

export type ExamplesPage = {
  items: Example[];
  total: number;
  page: number;
  hasMore: boolean;
  stats: Stats;
};

export type ExamplesFilters = {
  status?: Status;
  category?: string;
  q?: string;
  page?: number;
};
