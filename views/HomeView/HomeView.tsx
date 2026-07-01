import styles from './HomeView.module.css'
import { VStack } from '@/components/VStack'

function HomeView() {
  return (
    <VStack className={styles.container} space='lg'>
      <p>Website under construction.</p>
    </VStack>
  )
}

export { HomeView }
