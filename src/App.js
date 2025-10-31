import Table from "./Table"
import Form from './Form'

import { getData,deleteData,postData,putData } from "./api"
import { useEffect, useState } from "react"


function App(){
   const [products, setProducts] = useState([])
   const [openForm, setOpenForm] = useState(false)
   const [edit, setEdit] = useState(false)
  const [initialForm, setForm] = useState({
    name:"",price:"",category:""
   })
   useEffect(
    ()=>{
        getProducts()
    },[]
   )

   let getProducts = async ()=>{
    let res = await getData();
    setProducts(res.data)
   }

   let deleteProduct = async (id)=>{
     await deleteData(id);
     getProducts()
    // setProducts(res.data)
   }

   let addProduct = async (product)=>{

    let data = {
    
      name:product.name,
      price:product.price,
      category:product.category
    }
    if(edit)
      await putData(product.id,data);
      else
     await postData(data);
     getProducts();
     setOpenForm(false)
    
   }

   let editProduct = async (data)=>{
    setForm(data)
     setOpenForm(true)
     setEdit(true)
   }

   let showForm = ()=>{
    setOpenForm(true)
    setForm({
    name:"",price:"",category:""
   })
   }
   let closeForm = ()=>{
    setOpenForm(true)
   }
  return(
    <div className="wrapper m-5 w-50"> 
   
        <h2 className="text-primary">CRUD operation demo</h2>
        <button className="btn btn-primary"onClick={()=>{
          showForm()
        }} >Add Product</button>
        <Table products = {products} delete={deleteProduct} edit={editProduct}></Table>
        {
          openForm && <Form closeForm={closeForm} data={initialForm} add={addProduct}></Form>
        }

    </div>
  )
}

export default App