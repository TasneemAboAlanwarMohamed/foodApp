import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { InputGroup } from "react-bootstrap";
import Form from 'react-bootstrap/Form';

export default function SearchInput({value, onChange}) {
  return <>
  
             <InputGroup className="mb-3 search-input ">
              <FontAwesomeIcon className="search-icon" icon={faMagnifyingGlass} />
              <Form.Control
              type="text"
              value={value}
              onChange={onChange}
                placeholder="Search here ... "
                aria-label="search"
                aria-describedby="basic-addon1"
              />
            </InputGroup>
            
  </>
}
