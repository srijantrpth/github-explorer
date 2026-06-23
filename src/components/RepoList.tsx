import {RepoCard} from './RepoCard'
import type { Repository } from '../App'
export const RepoList = ({repos}:{repos:Repository[]}) => {


return (
    <>
    <div className='flex flex-col mt-20 gap-16'>
    {repos.map((repo: Repository)=>(
        <RepoCard repo = {repo} key={repo.id}/>
    ))}
    </div>
    </>
)
}