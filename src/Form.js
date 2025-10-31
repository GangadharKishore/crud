import { useState } from "react"

function Form(props){
   const[product,setProduct] = useState(props.data)

   let changeFormData =(event)=> {
    
    const{name,value} = event.target

    setProduct({...product,[name]:value})
    

   }
    return(
        <div className="form-overlay">

            <form>
                <div className="form-group">  
                    {/* bootstrap ki label & input in form group */}
                    <label>Name:</label>
                    <input className="form-control mt-2" value={product.name} type="text" name="name" placeholder="Enter Name"
                    onChange={changeFormData}/>

                </div>
                <div className="form-group">  
                    <label>Price:</label>
                    <input className="form-control mt-2" value={product.price} type="number" name="price" placeholder="Enter Price"
                    onChange={changeFormData}/>

                </div>
                <div className="form-group">
                    <label>Category:</label>
                    <select className="form-control mt-2" value={product.category} name="category"
                     onChange={changeFormData}
                    
                    >

                        <option value='-1'></option>
                        <option value={'mobiles'}>Mobiles</option>
                        <option value={'laptops'}>Laptops</option>
                        <option value={'tv'}>TV's</option>

                    </select>

                </div>

                <button className="btn btn-primary float-end" 
                onClick={(e)=>{
                    e.preventDefault()
                    props.add(product)

                }}
                >Send</button>
                <button className="btn btn-danger float-end"
                onClick={(e)=>{
                    e.preventDefault()
                    props.closeForm()

                }}
                >Cancel</button>
            </form>

        </div>
    )

}

export default Form

//float-end bootstrap to get in rightside