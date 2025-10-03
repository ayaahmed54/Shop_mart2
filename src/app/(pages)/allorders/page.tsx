import React from 'react'
import { jwtDecode } from 'jwt-decode'
export default function AllOrdare() {
    const incodedToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4ODY1YmQ2NDA5YTQ0MzA0MTkxNzU5NiIsIm5hbWUiOiJBaG1lZCBBYmQgQWwtTXV0aSIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzU4NDg1MDc3LCJleHAiOjE3NjYyNjEwNzd9.F7GFLfohcmS59w7EVpzPNpGA1jUS3j3jCzNR5jFDz-o"
    const { id }: { id: string } = jwtDecode(incodedToken);
    async function getAllOrdrs() {
        console.log('hello')
        const response = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/user/${id}`)
        const playLoad = await response.json();
        console.log(playLoad);

    }
    getAllOrdrs();
    return (
        <div>
            AllOrdrs
        </div>
    )
}


