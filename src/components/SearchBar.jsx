import React from "react";
import { FiSearch } from "react-icons/fi";
const SearchBar = React.memo(({ value, onChange, placeholder = "Search..." }) => <label className="table-search"><FiSearch /><input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} /></label>);
export default SearchBar;
