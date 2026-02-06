import { getFirestore, collection, addDoc, serverTimestamp } from 'firebase/firestore'
import { initializeApp } from 'firebase/app'
import firebaseConfig from './firebaseConfig'

const app = initializeApp(firebaseConfig)
const db = getFirestore(app)

export async function saveCodeSnapshot(userId, problemId, code, language = 'python') {
  const col = collection(db, 'code_history')
  const doc = await addDoc(col, {
    userId,
    problemId,
    code,
    language,
    createdAt: serverTimestamp(),
  })
  return doc.id
}
