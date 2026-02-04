const Productfilter =  (props) =>{

    return(
       <div>
        Cheaper<input type="radio" name="filter" value={'cheaper'} onChange={(e)=> props.type(e.target.value)}/>
        Expensive<input type="radio" name="filter"  value={'expensive'} onChange={(e)=> props.type(e.target.value)}/>
       </div>
    )
}


export default Productfilter