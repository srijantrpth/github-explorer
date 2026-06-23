import type { Repository } from "@/App"
import { Text, Stack, Image, For, RatingGroup } from "@chakra-ui/react"
export const RepoCard = ({repo}:{repo: Repository}) => {

    return (

        <>
        <Stack className="flex flex-col gap-5 ">
            <Image  height="100px" width="100px" className="m-auto justify-center" rounded="md" src={repo.owner.avatar_url}></Image>

            <Text textStyle="3xl" >{repo.name}</Text>
            <Text textStyle="1xl" >{repo.description}</Text>
            <For each={['md']}>
                {(size)=>(

                    <RatingGroup.Root readOnly key={size} count={1} defaultValue={1} size={size}>
                    <RatingGroup.HiddenInput/>
{repo.stargazers_count}
                    <RatingGroup.Control/>
                    </RatingGroup.Root>
                    )}
            </For>
                                



        </Stack>
        
        </>
    )
}