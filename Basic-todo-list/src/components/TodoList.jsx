function TodoList(props){
    return <>
        <li >
            {props.item}
            <span><button onClick={
                e=>props.onDelete(props.index)
            }>Delete</button></span>
        </li>
    
    </>
}
export default TodoList;