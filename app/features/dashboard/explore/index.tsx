import React from 'react'
import SearchList from '~/Components/chunks/explore-chunk/search-chunk/SearchList'
import DiscoverySections from '~/Components/chunks/explore-chunk/discover-chunk/DiscoverSections'

const index = () => {
  return (
    <div>
        <SearchList />
        <DiscoverySections />
    </div>
  )
}

export default index