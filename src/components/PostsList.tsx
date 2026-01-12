import { Link } from "react-router-dom";
import { Table, Form, ButtonGroup, Button } from "react-bootstrap";
import useGetPosts from "../hooks/useGetPosts";

export default function PostsList(){
  const { data, isLoading, isError, error } = useGetPosts();

  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (isError) {
    return <p>Error: {error.message}</p>;
  }

  // ✅ NOW data is available
  console.log("posts", data);

    return(

<Table striped bordered hover>
<thead>
  <tr>
    <th>#</th>
    <th>Title</th>
    <th>Status</th>
    <th style={{ width: "10%" }}>Top Rate</th>
    <th>Actions</th>
  </tr>
</thead>
<tbody>
  {data.map((el,i)=>{
    return(
      <tr>
      <td>{++i}</td>
      <td>
        <Link to="/info">{el.title} </Link>
      </td>
      <td>{el.status}</td>
      <td style={{ textAlign: "center" }}>
        <Form.Check // prettier-ignore
          type="switch"
        />
      </td>
      <td>
        <ButtonGroup aria-label="Basic example">
          <Button variant="danger">Delete</Button>
        </ButtonGroup>
      </td>
    </tr>
    )
  })}
 
</tbody>
</Table>
    )
}
