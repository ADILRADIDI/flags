import { useState, useCallback, useEffect } from 'react'
import './App.css'

// Custom hooks for localStorage persistence
const useLocalStorage = (key, initialValue) => {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key)
      return item ? JSON.parse(item) : initialValue
    } catch (error) {
      console.warn(`Error reading localStorage key "${key}":`, error)
      return initialValue
    }
  })

  const setValue = useCallback((value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value
      setStoredValue(valueToStore)
      window.localStorage.setItem(key, JSON.stringify(valueToStore))
    } catch (error) {
      console.warn(`Error setting localStorage key "${key}":`, error)
    }
  }, [key, storedValue])

  return [storedValue, setValue]
}

// Utility functions
const generateId = () => Date.now().toString(36) + Math.random().toString(36).substr(2, 9)

const formatDate = (dateString) => {
  const now = new Date()
  const postDate = new Date(dateString)
  const diffInSeconds = Math.floor((now - postDate) / 1000)

  if (diffInSeconds < 60) return 'à l\'instant'
  if (diffInSeconds < 3600) return `il y a ${Math.floor(diffInSeconds / 60)} min`
  if (diffInSeconds < 86400) return `il y a ${Math.floor(diffInSeconds / 3600)} h`
  if (diffInSeconds < 604800) return `il y a ${Math.floor(diffInSeconds / 86400)} j`
  
  return postDate.toLocaleDateString('fr-FR')
}

// Sample data initialization
const getSampleData = () => {
  const sampleUsers = [
    {
      id: 'user1',
      username: 'Marie_Dev',
      email: 'marie@example.com',
      bio: 'Développeuse passionnée par React et les nouvelles technologies',
      createdAt: new Date('2024-01-15').toISOString(),
      followers: ['user2', 'user3'],
      following: ['user2']
    },
    {
      id: 'user2',
      username: 'Alexandre_Tech',
      email: 'alexandre@example.com',
      bio: 'Tech lead chez StartupXYZ. Amateur de café et de code propre',
      createdAt: new Date('2024-02-10').toISOString(),
      followers: ['user1'],
      following: ['user1', 'user3']
    },
    {
      id: 'user3',
      username: 'Sophie_Design',
      email: 'sophie@example.com',
      bio: 'UX/UI Designer créative. J\'aime créer des expériences utilisateur mémorables',
      createdAt: new Date('2024-03-05').toISOString(),
      followers: ['user1', 'user2'],
      following: ['user1']
    }
  ]

  const samplePosts = [
    {
      id: 'post1',
      userId: 'user1',
      content: 'Salut tout le monde! Je viens de terminer mon nouveau projet React. C\'est incroyable de voir comme cette librairie évolue rapidement! 🚀',
      imageUrl: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
      createdAt: new Date('2024-10-20T14:30:00').toISOString(),
      likes: ['user2', 'user3'],
      comments: [
        {
          id: 'comment1',
          userId: 'user2',
          content: 'Félicitations Marie! Peux-tu partager le repo GitHub?',
          createdAt: new Date('2024-10-20T15:00:00').toISOString()
        },
        {
          id: 'comment2',
          userId: 'user3',
          content: 'Superbe travail! L\'interface a l\'air très clean 👌',
          createdAt: new Date('2024-10-20T15:30:00').toISOString()
        }
      ],
      shares: ['user2']
    },
    {
      id: 'post2',
      userId: 'user2',
      content: 'Petit conseil du jour: toujours commenter son code! Votre futur vous vous remerciera 😄 #cleancode #javascript',
      imageUrl: null,
      createdAt: new Date('2024-10-20T10:15:00').toISOString(),
      likes: ['user1'],
      comments: [
        {
          id: 'comment3',
          userId: 'user1',
          content: 'Tellement vrai! J\'ai passé 2h hier à comprendre mon propre code d\'il y a 6 mois 😅',
          createdAt: new Date('2024-10-20T11:00:00').toISOString()
        }
      ],
      shares: []
    },
    {
      id: 'post3',
      userId: 'user3',
      content: 'Inspiration du jour: ces nouveaux designs de Material You sont vraiment magnifiques! L\'évolution du design mobile est fascinante 🎨',
      imageUrl: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
      createdAt: new Date('2024-10-19T16:45:00').toISOString(),
      likes: ['user1', 'user2'],
      comments: [
        {
          id: 'comment4',
          userId: 'user2',
          content: 'Google a vraiment révolutionné le design avec Material You',
          createdAt: new Date('2024-10-19T17:00:00').toISOString()
        }
      ],
      shares: ['user1']
    }
  ]

  return { users: sampleUsers, posts: samplePosts }
}

// Create Post Component
function CreatePost({ onCreatePost }) {
  const [content, setContent] = useState('')
  const [imageUrl, setImageUrl] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!content.trim()) return

    onCreatePost({
      content: content.trim(),
      imageUrl: imageUrl.trim() || null
    })

    setContent('')
    setImageUrl('')
  }

  return (
    <div style={{
      background: 'white',
      padding: '20px',
      borderRadius: '15px',
      boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
      marginBottom: '20px'
    }}>
      <h3 style={{ marginTop: 0, color: '#333' }}>Créer un nouveau post</h3>
      <form onSubmit={handleSubmit}>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Quoi de neuf ?"
          rows="4"
          style={{
            width: '100%',
            padding: '15px',
            border: '2px solid #e1e5e9',
            borderRadius: '10px',
            fontSize: '16px',
            marginBottom: '15px',
            resize: 'vertical'
          }}
        />
        <input
          type="url"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
          placeholder="URL de l'image (optionnel)"
          style={{
            width: '100%',
            padding: '12px',
            border: '2px solid #e1e5e9',
            borderRadius: '8px',
            fontSize: '16px',
            marginBottom: '15px'
          }}
        />
        <button
          type="submit"
          disabled={!content.trim()}
          style={{
            background: content.trim() ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : '#ccc',
            color: 'white',
            border: 'none',
            padding: '12px 25px',
            borderRadius: '25px',
            cursor: content.trim() ? 'pointer' : 'not-allowed',
            fontWeight: '600'
          }}
        >
          📝 Publier
        </button>
      </form>
    </div>
  )
}

// Main ReactConnect Component
function ReactConnect() {
  // Persistent state using localStorage
  const [users, setUsers] = useLocalStorage('reactconnect_users', [])
  const [currentUser, setCurrentUser] = useLocalStorage('reactconnect_currentUser', null)
  const [posts, setPosts] = useLocalStorage('reactconnect_posts', [])
  
  // UI state
  const [isLogin, setIsLogin] = useState(true)
  const [activeTab, setActiveTab] = useState('feed')
  const [searchTerm, setSearchTerm] = useState('')

  // Authentication functions
  const handleLogin = (username, password) => {
    const user = users.find(u => u.username === username && u.password === password)
    if (user) {
      setCurrentUser(user)
    } else {
      alert('Nom d\'utilisateur ou mot de passe incorrect!')
    }
  }

  const handleRegister = (userData) => {
    if (users.some(u => u.username === userData.username)) {
      alert('Ce nom d\'utilisateur existe déjà!')
      return
    }
    if (users.some(u => u.email === userData.email)) {
      alert('Cet email est déjà utilisé!')
      return
    }

    const newUser = {
      id: generateId(),
      username: userData.username,
      email: userData.email,
      password: userData.password,
      bio: userData.bio,
      createdAt: new Date().toISOString(),
      followers: [],
      following: []
    }

    setUsers(prev => [...prev, newUser])
    setCurrentUser(newUser)
  }

  const handleLogout = () => {
    setCurrentUser(null)
    setActiveTab('feed')
    setSearchTerm('')
  }

  // Post functions
  const handleCreatePost = (postData) => {
    if (!currentUser || !currentUser.id) {
      console.error('Cannot create post: currentUser is null or invalid')
      return
    }

    const newPost = {
      id: generateId(),
      userId: currentUser.id,
      content: postData.content,
      imageUrl: postData.imageUrl,
      createdAt: new Date().toISOString(),
      likes: [],
      comments: [],
      shares: []
    }

    setPosts(prev => [newPost, ...prev])
  }

  // If not logged in or currentUser is invalid, show auth form
  if (!currentUser || !currentUser.id || !currentUser.username) {
    return (
      <AuthForm
        onLogin={handleLogin}
        onRegister={handleRegister}
        isLogin={isLogin}
        setIsLogin={setIsLogin}
      />
    )
  }

  // Main app layout - simple version for now
  return (
    <div style={{ minHeight: '100vh', background: '#f0f2f5' }}>
      <header style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        padding: '15px 20px',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <h1 style={{ margin: 0, fontSize: '1.5rem' }}>
            🚀 ReactConnect
          </h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <span>Bienvenue, {currentUser.username}!</span>
            <button
              onClick={handleLogout}
              style={{
                background: '#ef4444',
                border: 'none',
                color: 'white',
                padding: '8px 15px',
                borderRadius: '15px',
                cursor: 'pointer'
              }}
            >
              🚪 Déconnexion
            </button>
          </div>
        </div>
      </header>

      <main style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
        <CreatePost onCreatePost={handleCreatePost} />
        
        {posts.length === 0 ? (
          <div style={{
            background: 'white',
            padding: '40px',
            borderRadius: '15px',
            textAlign: 'center',
            color: '#666'
          }}>
            <h3>Aucun post pour le moment</h3>
            <p>Créez votre premier post pour commencer!</p>
          </div>
        ) : (
          posts
            .filter(post => post.userId === currentUser.id)
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
            .map(post => (
              <div key={post.id} style={{
                background: 'white',
                padding: '20px',
                borderRadius: '15px',
                boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
                marginBottom: '20px'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '15px' }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontWeight: 'bold',
                    marginRight: '12px'
                  }}>
                    {currentUser.username.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <div style={{ fontWeight: '600', color: '#333' }}>{currentUser.username}</div>
                    <div style={{ fontSize: '12px', color: '#666' }}>{formatDate(post.createdAt)}</div>
                  </div>
                </div>

                <p style={{ marginBottom: '15px', lineHeight: '1.6', color: '#333' }}>
                  {post.content}
                </p>

                {post.imageUrl && (
                  <img
                    src={post.imageUrl}
                    alt="Post"
                    style={{
                      width: '100%',
                      maxHeight: '400px',
                      objectFit: 'cover',
                      borderRadius: '10px',
                      marginBottom: '15px'
                    }}
                    onError={(e) => {
                      e.target.style.display = 'none'
                    }}
                  />
                )}

                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '20px',
                  borderTop: '1px solid #e1e5e9',
                  paddingTop: '15px',
                  color: '#666',
                  fontSize: '14px'
                }}>
                  <span>❤️ {post.likes.length}</span>
                  <span>💬 {post.comments.length}</span>
                  <span>🔄 {post.shares.length}</span>
                </div>
              </div>
            ))
        )}
      </main>
    </div>
  )
}

export default function App() {
  return <ReactConnect />
}
