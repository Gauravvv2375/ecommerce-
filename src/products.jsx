import { useState } from 'react';
import Productfilter from './pfilter'   



const Products = () => {

    let original = [
        { id: 1, name: "laptop", price: 1000 },
        { id: 2, name: "mobile", price: 7500 },
        { id: 3, name: "mobile", price: 5600 }
    ];
    
    const  [products, setProducts] = useState(original)

    const handleProductFiltering = (criteria) =>{
        if (criteria === 'cheaper'){
            let sorted = products.sort((p1,p2) => p1.price - p2.price)
            setProducts([...sorted])

        }
        else if (criteria === 'expensive'){
            let sorted = products.sort((p1,p2) => p2.price - p1.price)
            setProducts([...sorted])

        }
        else{}
    }

    const DeleteProduct = (id,name) =>{
        const confirmation = confirm('are you sure to delete'+ " " + name )
        if(confirmation){
            setProducts(products.filter( p => p.id !=id))
        }


    }

    const product = products.map(p => {
        return (
            <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.name}</td>
                <td>{p.price}</td>
                <td> <button onClick={() => console.log(p)}> Add to CArt</button></td>
                <td> <button onClick={() => DeleteProduct(p.id, p.name)}> Delete</button></td>
            </tr>
        )

    })

    if (products.length > 0) {


        return (
            <>

                <Productfilter type ={handleProductFiltering}></Productfilter>
               


                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Price</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {product}
                    </tbody>

                </table>



            </>



        )
    }


    else {
        return <h2>stock out</h2>
    }

}
export default Products

