import { Pressable} from 'react-native'
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome'
import { faTimesCircle } from '@fortawesome/free-solid-svg-icons'


export const GoBackChatButtom = ({create}) => {
  return (
    <Pressable onPress={create}>
      <FontAwesomeIcon icon={faTimesCircle} size={30} color='#3674B5'/>
    </Pressable>
  )
}

