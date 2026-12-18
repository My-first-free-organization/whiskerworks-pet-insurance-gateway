export interface Pet {
  id: string;
  createdAt: Date;
  status: 'active' | 'archived';
}
