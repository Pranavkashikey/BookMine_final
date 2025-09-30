import React, { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import BookCard from '../BookCards/BookCard';
import { FaSearch } from "react-icons/fa";
const SearchBar = () => {
  const [query, setQuery] = useState('');
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

 
  const handleSearch = async () => {
    if (!query.trim()) return;

    try {
      setLoading(true);
      const res = await axios.get(`http://localhost:1000/api/v1/searchbooks?q=${query}`);
      console.log("Response:", res.data);
      setBooks(res.data.data);
        //  yeh search result aa raha hai
    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setLoading(false);
      setQuery('');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div style={styles.container}>
      
      <div style={styles.inputWrapper}>
        <input
          type="text"
          placeholder="Search by title, author, or language"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          style={styles.input}
        />
      <button
  onClick={handleSearch}
  onMouseEnter={() => setIsHovering(true)}
  onMouseLeave={() => setIsHovering(false)}
  style={styles.button(isHovering)}
>
  <FaSearch />
</button>

      </div>

      {loading ? (
        <p>Loading...</p>
      ) : books.length > 0 ? (


<ul style={styles.results}>
  {books.map((book) => (
    <li
  key={book._id}
  style={{
    ...styles.item,
    
    padding: '4px',
    margin:'2px 0',
    lineHeight: '1.1',
    
    
    
  }}
>
  <Link
        to={`/books/${book._id}`}
        style={{ textDecoration: 'none', display: 'block' , width: '200px',
    height: '0px'}}
        onClick={() => {
          setQuery(''); // clear the search bar
          setBooks([]); // optional: clear search results
        }}
      >
        <BookCard data={book}  />
      </Link>
</li>

  ))}
</ul>



      ) : (
        query && <p>No results found.</p>
      )}
    </div>
  );
};

const styles = {
  container: {
    padding: '1rem',
    maxWidth: '600px',
    margin: 'auto',
  },
 bookCard: {
  display: 'flex',
  gap: '1rem',
  padding: '0.5rem',
  borderBottom: '1px solid #ddd',
  cursor: 'pointer',
  transition: 'background 0.2s',
},

image: {
  width: '80px',
  height: '100px',
  objectFit: 'cover',
},

  heading: {
    marginBottom: '1rem',
    fontSize: '1.5rem',
  },
  inputWrapper: {
    display: 'flex',
    color:'black',
    border:'black 2px solid',
    gap: '0.1rem',
  },
  input: {
    flex: 1,
    padding: '0.5rem',
    fontSize: '1rem',
  },
  button: (isHovering) => ({
    padding: '0.5rem',
    fontSize: '1rem',
    cursor: 'pointer',
    backgroundColor: isHovering ? 'black' : 'grey',
    color: 'white',
    border: 'none',
    transition: 'background-color 0.2s',
  }),
  results: {
    listStyle: 'none',
    paddingLeft: 0,
    marginTop: '1rem',
  },
  item: {
  padding: '0.5rem 0',
},

link: {
  textDecoration: 'none',
  color: 'inherit',
  ':hover': {
    backgroundColor: '#f0f0f0'
  },

}
};

export default SearchBar;
