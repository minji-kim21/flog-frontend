import { Dropdown } from "react-bootstrap";
import 'bootstrap/dist/css/bootstrap.min.css';

export default function PhotoOptionDropdown({ onEdit, onDelete }){
    return(
        <Dropdown>
            <Dropdown.Toggle variant="link" id="dropdown-basic" className="p-0">
                <i className="fa-solid fa-ellipsis-vertical text-dark fs-5"></i>
            </Dropdown.Toggle>

            <Dropdown.Menu>
                <Dropdown.Item onClick={onEdit}>수정</Dropdown.Item> 
                <Dropdown.Item onClick={onDelete}>삭제</Dropdown.Item> 
            </Dropdown.Menu>
        </Dropdown>
    )
}