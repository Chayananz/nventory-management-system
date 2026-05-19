export type ItemSelection = {
  itemId: string;
  shareWithMemberIds: string[];
};

export type Member = {
  id: string;
  userId: string;
  name: string;
  joinedAt: Date | null;
  selections: ItemSelection[];
  finalAmount: number | null;
  confirmedAt: Date | null;
};
