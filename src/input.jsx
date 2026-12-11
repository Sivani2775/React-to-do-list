function Tasks(props) {
  return (
    <>
      <div className="tasklist">
        <h1 id={props.id}>
          {props.name}
        </h1>
        <button onClick={() => props.delete1(props.id)}>Delete</button>
        <button onClick={() => props.complete1(props.id)}>Complte</button>
      </div>
    </>
  );
}

export default Tasks;