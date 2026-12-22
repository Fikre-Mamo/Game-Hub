import { Grid, GridItem } from '@chakra-ui/react'
import NavBar from './components/NavBar'

function App() {
  return (
    <>
      {/* Define responsive grid layouts for mobile and large screens. */}
      <Grid templateAreas={{
        base: `"nav" "main"`,
        lg: `"nav nav" "aside main"`
      }}>
        {/* Navigation area spanning the full width on larger screens. */}
        <GridItem area="nav">
          <NavBar />
        </GridItem>
        {/* Sidebar hidden on mobile and displayed on large screens. */}
        <GridItem area="aside" bg="gold" display={{ base: 'none', lg: 'block' }}>
          Aside
        </GridItem>
        {/* Main content area. */}
        <GridItem area="main" bg="lightblue">
          Main
        </GridItem>
      </Grid>
    </>
  )
}

export default App
