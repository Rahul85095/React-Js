
export function DataGrid(props){

    return(
        <div className="table-responsive">
            <table className="table table-hover">
                <caption className="caption-top">{props.title}</caption>
                  <thead>
                     {props.fields.map((field,index)=><th key={index}>{field}</th>)} 
                  </thead>
                  <tbody>
                    {props.data.map((data,index)=><tr key={index}> {Object.keys(item).map((key,index)=><td key={index}>{item[key]}</td>)}  </tr>)}
                  </tbody>
            </table>
        </div>
    )

}