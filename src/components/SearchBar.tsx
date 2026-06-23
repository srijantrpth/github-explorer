import { Input } from "@chakra-ui/react";
export const SearchBar = ({query, queryChange}:{query: string; queryChange: (value:string)=>void}) => {
return (

    <Input value={query} onChange={(e)=>queryChange(e.target.value)} variant={"outline"}/>

)
}