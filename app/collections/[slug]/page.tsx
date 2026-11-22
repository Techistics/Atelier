import CollectionContent from './CollectionContent';
export default async function CollectionPage({params}:{params:Promise<{slug:string}>}){const {slug}=await params;return <CollectionContent slug={slug}/>;}
