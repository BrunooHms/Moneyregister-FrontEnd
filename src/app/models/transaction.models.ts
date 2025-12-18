export interface ITransaction {
    id?: number;
    description : string;
    price: number;
    type: 'entrada' | 'saida';
    category: string;
    date: string
}