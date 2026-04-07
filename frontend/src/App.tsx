import { useState, useEffect } from 'react';
import styled from 'styled-components';
import { Search, AlertCircle } from 'lucide-react';

const Container = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
  font-family: system-ui, sans-serif;
`;

const Form = styled.form`
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;
`;

const Input = styled.input`
  padding: 0.5rem;
  border: 1px solid #ccc;
  border-radius: 4px;
  flex: 1;
`;

const Select = styled.select`
  padding: 0.5rem;
  border: 1px solid #ccc;
  border-radius: 4px;
`;

const Button = styled.button`
  padding: 0.5rem 1rem;
  background: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  
  &:hover { background: #0056b3; }
`;

const ErrorBox = styled.div`
  padding: 1rem;
  background: #ffcccc;
  color: #cc0000;
  border-radius: 4px;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

// --- Refactored Table Styles ---
const Table = styled.table`
  width: 100%;
  text-align: left;
  border-collapse: collapse;
`;

const Th = styled.th`
  border-bottom: 2px solid #ddd;
  padding: 0.5rem 0;
`;

const Td = styled.td`
  padding: 0.5rem 0;
`;

const Tr = styled.tr`
  border-bottom: 1px solid #ddd;
`;

interface InventoryItem {
  id: number;
  product_name: string;
  category: string;
  price: number;
  quantity: number;
}

export default function App() {
  const [results, setResults] = useState<InventoryItem[]>([]);
  const [q, setQ] = useState('');
  const [category, setCategory] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [error, setError] = useState('');
  const [searched, setSearched] = useState(false);

  // Initial load fetch
  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000';
        const res = await fetch(`${apiUrl}/api/search`);
        if (res.ok) {
          const data = await res.json();
          setResults(data);
          setSearched(true);
        }
      } catch (err) {
        console.error("Failed to fetch initial data", err);
      }
    };
    fetchInitialData();
  }, []);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (minPrice && maxPrice && Number(minPrice) > Number(maxPrice)) {
      setError('Minimum price cannot be greater than maximum price.');
      return;
    }

    try {
      const queryParams = new URLSearchParams();
      if (q) queryParams.append('q', q);
      if (category) queryParams.append('category', category);
      if (minPrice) queryParams.append('minPrice', minPrice);
      if (maxPrice) queryParams.append('maxPrice', maxPrice);

      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000';
      const res = await fetch(`${apiUrl}/api/search?${queryParams}`);
      
      if (!res.ok) throw new Error('Failed to fetch data');
      
      const data = await res.json();
      setResults(data);
      setSearched(true);
    } catch{
      setError('An error occurred while fetching inventory.');
    }
  };

  return (
    <Container>
      <h1>Zeerostock Inventory Search</h1>
      
      <Form onSubmit={handleSearch}>
        <Input 
          placeholder="Search product..." 
          value={q} 
          onChange={e => setQ(e.target.value)} 
          aria-label="Search product"
        />
        <Select 
          value={category} 
          onChange={e => setCategory(e.target.value)}
          aria-label="Select Category"
          title="Select a product category"
        >
          <option value="">All Categories</option>
          <option value="Electronics">Electronics</option>
          <option value="Furniture">Furniture</option>
          <option value="Stationery">Stationery</option>
        </Select>
        <Input 
          type="number" 
          placeholder="Min Price" 
          value={minPrice} 
          onChange={e => setMinPrice(e.target.value)} 
          aria-label="Minimum Price"
        />
        <Input 
          type="number" 
          placeholder="Max Price" 
          value={maxPrice} 
          onChange={e => setMaxPrice(e.target.value)} 
          aria-label="Maximum Price"
        />
        <Button type="submit"><Search size={18} /> Search</Button>
      </Form>

      {error && <ErrorBox><AlertCircle size={18} /> {error}</ErrorBox>}

      {!error && searched && results.length === 0 && (
        <p>No results found for your search criteria.</p>
      )}

      {!error && results.length > 0 && (
        <Table>
          <thead>
            <Tr>
              <Th>Product</Th>
              <Th>Category</Th>
              <Th>Quantity</Th>
              <Th>Price</Th>
            </Tr>
          </thead>
          <tbody>
            {results.map(item => (
              <Tr key={item.id}>
                <Td>{item.product_name}</Td>
                <Td>{item.category}</Td>
                <Td>{item.quantity}</Td>
                <Td>${item.price.toFixed(2)}</Td>
              </Tr>
            ))}
          </tbody>
        </Table>
      )}
    </Container>
  );
}