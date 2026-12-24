/**
 * Firebase projesine bir test kullanıcısı, adres, favori ve örnek sipariş ekler.
 * Kullanım: npm run seed:firebase (ayarları ve SEED_* değerlerini .env dosyasından okur)
 */
import { initializeApp, deleteApp } from 'firebase/app'
import {
  connectAuthEmulator,
  createUserWithEmailAndPassword,
  getAuth,
  signInWithEmailAndPassword,
} from 'firebase/auth'
import { connectFirestoreEmulator, doc, getDoc, getFirestore, writeBatch } from 'firebase/firestore'

const {
  NUXT_PUBLIC_FIREBASE_API_KEY: apiKey,
  NUXT_PUBLIC_FIREBASE_PROJECT_ID: projectId,
  NUXT_PUBLIC_FIREBASE_AUTH_DOMAIN: authDomain,
  NUXT_PUBLIC_FIREBASE_APP_ID: appId,
  NUXT_PUBLIC_FIREBASE_USE_EMULATOR: useEmulator,
  SEED_EMAIL: email,
  SEED_PASSWORD: password,
} = process.env

if (!apiKey || !projectId || !email || !password) {
  console.error('.env içinde Firebase ayarlarını, SEED_EMAIL ve SEED_PASSWORD değerlerini doldurun.')
  process.exit(1)
}

const app = initializeApp({ apiKey, projectId, authDomain, appId })
const auth = getAuth(app)
const db = getFirestore(app)
if (useEmulator === 'true') {
  connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true })
  connectFirestoreEmulator(db, '127.0.0.1', 8080)
}

try {
  const { user } = await createUserWithEmailAndPassword(auth, email, password).catch((error) => {
    if (error.code !== 'auth/email-already-in-use') throw error
    return signInWithEmailAndPassword(auth, email, password)
  })

  const orderRef = doc(db, 'orders', `WTS-SEED-${user.uid.slice(0, 8)}`)
  if ((await getDoc(orderRef)).exists()) {
    console.log('Test kullanıcısı ve örnek sipariş zaten var.')
  } else {
    const address = {
      label: 'Ev',
      recipient: 'Test Kullanıcısı',
      phone: '0500 000 00 00',
      city: 'Konya',
      district: 'Selçuklu',
      line: 'Örnek Mah. Deneme Sok. No: 1',
    }
    const createdAt = new Date().toISOString()
    const userRef = doc(db, 'users', user.uid)
    const batch = writeBatch(db)
    if (!(await getDoc(userRef)).exists()) {
      batch.set(userRef, {
        fullName: address.recipient,
        email: user.email,
        phone: address.phone,
        memberTier: 'Watsons Club',
        points: 0,
        createdAt,
      })
    }
    batch.set(doc(db, 'addresses', `seed-${user.uid}`), { ...address, userId: user.uid, isDefault: true })
    batch.set(doc(db, 'favorites', user.uid), { productIds: ['prd-1', 'prd-5'] })
    batch.set(orderRef, {
      userId: user.uid,
      createdAt,
      status: 'Hazırlanıyor',
      items: [{ productId: 'prd-1', title: 'Luma Kadife Mat Ruj 04 Gül 3,5 g', brand: 'Luma', price: 328.9, quantity: 2 }],
      subtotal: 657.8,
      discount: 0,
      shippingFee: 49.9,
      total: 707.7,
      shippingMethod: 'Standart Kargo',
      paymentMethod: 'card',
      address,
    })
    await batch.commit()
    console.log(`Hazır: ${email} hesabı, 1 adres, 2 favori ve 1 sipariş eklendi.`)
  }
} catch (error) {
  console.error('Örnek veri eklenemedi:', error.code ?? error.message)
  process.exitCode = 1
} finally {
  await deleteApp(app)
}
