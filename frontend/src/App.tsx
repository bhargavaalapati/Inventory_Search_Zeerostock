import { useState, useEffect } from 'react';
import styled, { createGlobalStyle } from 'styled-components';
import { Search, AlertCircle, PackageSearch, Package, Filter } from 'lucide-react';

const GlobalStyle = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=IBM+Plex+Mono:wght@400;500;600&display=swap');
`;

const Page = styled.div`
  min-height: 100vh;
  background-color: #f0ede8;
  font-family: 'Syne', sans-serif;
  color: #1a1612;
`;

const Header = styled.header`
  background: #0f0d0a;
  padding: 0 2.5rem;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 2px solid #f59e0b;
`;

const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: 0.625rem;
`;

const LogoTitle = styled.h1`
  margin: 0;
  font-size: 1.25rem;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #fff;
`;

const HeaderMeta = styled.span`
  font-family: 'IBM Plex Mono', monospace;
  font-size: 0.7rem;
  color: #6b6660;
  letter-spacing: 0.05em;
`;

const Container = styled.main`
  max-width: 1080px;
  margin: 0 auto;
  padding: 2.5rem 1.5rem;
`;

const SectionLabel = styled.div`
  font-family: 'IBM Plex Mono', monospace;
  font-size: 0.65rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: #8a8078;
  margin-bottom: 0.625rem;
`;

const FilterPanel = styled.div`
  background: #fff;
  border: 1px solid #d6d0c8;
  border-top: 3px solid #f59e0b;
  border-radius: 2px;
  padding: 1.5rem;
  margin-bottom: 2rem;
`;

const Form = styled.form`
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr auto;
  gap: 1rem;
  align-items: end;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
`;

const Label = styled.label`
  font-family: 'IBM Plex Mono', monospace;
  font-size: 0.65rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #8a8078;
  font-weight: 500;
`;

const Input = styled.input`
  padding: 0.55rem 0.875rem;
  border: 1px solid #d6d0c8;
  border-radius: 2px;
  font-size: 0.9rem;
  font-family: 'Syne', sans-serif;
  background: #faf9f7;
  color: #1a1612;
  outline: none;
  transition: border-color 0.15s, background 0.15s;

  &:focus {
    border-color: #f59e0b;
    background: #fff;
    box-shadow: 0 0 0 3px rgba(245, 158, 11, 0.12);
  }

  &::placeholder { color: #b0a89e; }
`;

const Select = styled.select`
  padding: 0.55rem 0.875rem;
  border: 1px solid #d6d0c8;
  border-radius: 2px;
  font-size: 0.9rem;
  font-family: 'Syne', sans-serif;
  background: #faf9f7;
  color: #1a1612;
  outline: none;
  transition: border-color 0.15s;
  cursor: pointer;

  &:focus {
    border-color: #f59e0b;
    box-shadow: 0 0 0 3px rgba(245, 158, 11, 0.12);
  }
`;

const Button = styled.button`
  padding: 0.55rem 1.5rem;
  background: #0f0d0a;
  color: #f59e0b;
  border: 1px solid #0f0d0a;
  border-radius: 2px;
  font-family: 'IBM Plex Mono', monospace;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  height: 38px;
  transition: background 0.15s, color 0.15s;
  white-space: nowrap;

  &:hover {
    background: #f59e0b;
    color: #0f0d0a;
    border-color: #f59e0b;
  }
`;

const ResultsPanel = styled.div`
  background: #fff;
  border: 1px solid #d6d0c8;
  border-radius: 2px;
  overflow: hidden;
`;

const ResultsHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.875rem 1.5rem;
  border-bottom: 1px solid #e8e4de;
  background: #faf9f7;
`;

const ResultCount = styled.span`
  font-family: 'IBM Plex Mono', monospace;
  font-size: 0.7rem;
  color: #8a8078;
  letter-spacing: 0.06em;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  text-align: left;
`;

const Th = styled.th`
  padding: 0.75rem 1.5rem;
  background: #0f0d0a;
  color: #8a8078;
  font-family: 'IBM Plex Mono', monospace;
  font-weight: 500;
  font-size: 0.65rem;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  border-bottom: 2px solid #2a2520;
`;

const Td = styled.td`
  padding: 0.9rem 1.5rem;
  border-bottom: 1px solid #f0ede8;
  color: #1a1612;
  font-size: 0.92rem;
  vertical-align: middle;
`;

const Tr = styled.tr`
  transition: background 0.1s;
  &:hover { background: #faf9f7; }
  &:last-child td { border-bottom: none; }
`;

const ProductName = styled.span`
  font-weight: 600;
  letter-spacing: 0.01em;
`;

const CategoryBadge = styled.span<{ cat: string }>`
  font-family: 'IBM Plex Mono', monospace;
  font-size: 0.65rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  padding: 0.2rem 0.6rem;
  border-radius: 2px;
  background: ${({ cat }) =>
    cat === 'Electronics' ? '#e0f0ff' :
    cat === 'Furniture'   ? '#eaf3de' :
    '#faeeda'};
  color: ${({ cat }) =>
    cat === 'Electronics' ? '#0c447c' :
    cat === 'Furniture'   ? '#3b6d11' :
    '#633806'};
`;

const Quantity = styled.span`
  font-family: 'IBM Plex Mono', monospace;
  font-size: 0.85rem;
  color: #5a524a;
`;

const Price = styled.span`
  font-family: 'IBM Plex Mono', monospace;
  font-size: 0.9rem;
  font-weight: 600;
  color: #1a1612;
  letter-spacing: 0.02em;
`;

const ErrorBar = styled.div`
  display: flex;
  align-items: center;
  gap: 0.625rem;
  padding: 0.875rem 1.25rem;
  background: #fcebeb;
  border: 1px solid #f09595;
  border-left: 3px solid #e24b4a;
  border-radius: 2px;
  color: #501313;
  font-family: 'IBM Plex Mono', monospace;
  font-size: 0.8rem;
  margin-bottom: 1.5rem;
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 5rem 2rem;
  color: #8a8078;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
`;

const EmptyTitle = styled.h3`
  margin: 0;
  font-size: 1.1rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: #3a3430;
`;

const EmptyBody = styled.p`
  margin: 0;
  font-family: 'IBM Plex Mono', monospace;
  font-size: 0.75rem;
  color: #a09890;
  letter-spacing: 0.04em;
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
    } catch (err) {
      setError('An error occurred while fetching inventory. Please try again.');
    }
  };

  return (
    <>
      <GlobalStyle />
      <Page>
        <Header>
          <Logo>
            <Package size={20} color="#f59e0b" />
            <LogoTitle>IMS</LogoTitle>
          </Logo>
          <HeaderMeta>INVENTORY MANAGEMENT SYSTEM</HeaderMeta>
        </Header>

        <Container>
          <SectionLabel>Search &amp; Filter</SectionLabel>
          <FilterPanel>
            <Form onSubmit={handleSearch}>
              <InputGroup>
                <Label>Product Name</Label>
                <Input
                  placeholder="Search inventory..."
                  value={q}
                  onChange={e => setQ(e.target.value)}
                />
              </InputGroup>

              <InputGroup>
                <Label>Category</Label>
                <Select value={category} onChange={e => setCategory(e.target.value)}>
                  <option value="">All Categories</option>
                  <option value="Electronics">Electronics</option>
                  <option value="Furniture">Furniture</option>
                  <option value="Stationery">Stationery</option>
                </Select>
              </InputGroup>

              <InputGroup>
                <Label>Min Price ($)</Label>
                <Input
                  type="number"
                  placeholder="0"
                  value={minPrice}
                  onChange={e => setMinPrice(e.target.value)}
                />
              </InputGroup>

              <InputGroup>
                <Label>Max Price ($)</Label>
                <Input
                  type="number"
                  placeholder="999"
                  value={maxPrice}
                  onChange={e => setMaxPrice(e.target.value)}
                />
              </InputGroup>

              <Button type="submit">
                <Filter size={13} />
                Filter
              </Button>
            </Form>
          </FilterPanel>

          {error && (
            <ErrorBar>
              <AlertCircle size={15} />
              {error}
            </ErrorBar>
          )}

          <SectionLabel>Results</SectionLabel>
          <ResultsPanel>
            {!error && searched && results.length === 0 ? (
              <EmptyState>
                <PackageSearch size={40} color="#c8c0b8" />
                <EmptyTitle>No inventory found</EmptyTitle>
                <EmptyBody>Adjust your filters to find what you're looking for.</EmptyBody>
              </EmptyState>
            ) : (
              <>
                <ResultsHeader>
                  <SectionLabel style={{ margin: 0 }}>Inventory items</SectionLabel>
                  <ResultCount>{results.length} record{results.length !== 1 ? 's' : ''}</ResultCount>
                </ResultsHeader>
                <Table>
                  <thead>
                    <Tr>
                      <Th>Product</Th>
                      <Th>Category</Th>
                      <Th>Stock Level</Th>
                      <Th>Unit Price</Th>
                    </Tr>
                  </thead>
                  <tbody>
                    {results.map(item => (
                      <Tr key={item.id}>
                        <Td><ProductName>{item.product_name}</ProductName></Td>
                        <Td>
                          <CategoryBadge cat={item.category}>{item.category}</CategoryBadge>
                        </Td>
                        <Td><Quantity>{item.quantity} units</Quantity></Td>
                        <Td><Price>${item.price.toFixed(2)}</Price></Td>
                      </Tr>
                    ))}
                  </tbody>
                </Table>
              </>
            )}
          </ResultsPanel>
        </Container>
      </Page>
    </>
  );
}