import UserCard from './components/UserCard';
import UserInfo from './components/UserInfo';
import img1 from './assets/user_card/img1.svg'
import img2 from './assets/user_card/img2.svg'
import img3 from './assets/user_card/img3.svg'
import img4 from './assets/user_card/img4.svg'
import img5 from './assets/user_card/img5.svg'
import img6 from './assets/user_card/img6.svg'
import img7 from './assets/user_card/img7.svg'
import img8 from './assets/user_card/img8.svg'
import image1 from './assets/user_info/image1.svg'
import image2 from './assets/user_info/image2.svg'
import image3 from './assets/user_info/image3.svg'
function App() {

  const userCard = [
    {
      id: 1,
      img: img1,
      name: 'Emily Johnson',
      title: 'Product Manager',
      job: 'Product Development'
    },
    {
      id: 2,
      img: img2,
      name: 'Emily Johnson',
      title: 'Product Manager',
      job: 'Product Development'
    },
    {
      id: 3,
      img: img3,
      name: 'Emily Johnson',
      title: 'Product Manager',
      job: 'Product Development'
    },
    {
      id: 4,
      img: img4,
      name: 'Emily Johnson',
      title: 'Product Manager',
      job: 'Product Development'
    },
    {
      id: 5,
      img: img5,
      name: 'Emily Johnson',
      title: 'Product Manager',
      job: 'Product Development'
    },
    {
      id: 6,
      img: img6,
      name: 'Emily Johnson',
      title: 'Product Manager',
      job: 'Product Development'
    },
    {
      id: 7,
      img: img7,
      name: 'Emily Johnson',
      title: 'Product Manager',
      job: 'Product Development'
    },
    {
      id: 8,
      img: img8,
      name: 'Emily Johnson',
      title: 'Product Manager',
      job: 'Product Development'
    }
  ]

  const userInfo = [
    {
      id: 1,
      image: image1,
      title: 'Unraveling the Mysteries of the Ocean',
      definition: 'From the mesmerizing marine life that inhabits the coral reefs to the vast and uncharted depths that hold untold secrets, we embark on a journey of discovery and exploration. '
    },
    {
      id: 2,
      image: image2,
      title: 'Unraveling the Mysteries of the Ocean',
      definition: 'In this awe-inspiring exploration, we set out to uncover the beauty and allure of mountains, those ancient giants that tower over the landscape and evoke a sense of wonder and admiration. '
    },
    {
      id: 3,
      image: image2,
      title: 'Unraveling the Mysteries of the Ocean',
      definition: 'In this awe-inspiring exploration, we set out to uncover the beauty and allure of mountains, those ancient giants that tower over the landscape and evoke a sense of wonder and admiration. '
    },
    {
      id: 4,
      image: image2,
      title: 'Unraveling the Mysteries of the Ocean',
      definition: 'In this awe-inspiring exploration, we set out to uncover the beauty and allure of mountains, those ancient giants that tower over the landscape and evoke a sense of wonder and admiration. '
    },
    {
      id: 5,
      image: image3,
      title: 'Unraveling the Mysteries of the Ocean',
      definition: 'Step into the mesmerizing realm of the forest, a sanctuary of life teeming with a symphony of sounds, scents, and vibrant green hues. '
    }
  ]

  return (
    <div className='bg-[#F2EFEF]'>

      <p className='text-center pt-12 text-[42px] font-bold'>User Card</p>
      <div className='flex flex-wrap justify-center gap-6 my-16'>

        {
          userCard.map((card) => (
            <UserCard
              key={card.id}
              img={card.img}
              name={card.name}
              title={card.title}
              job={card.job}
            />

          ))
        }
      </div>

      <div>
        <p className='pt-10 text-center text-[42px] font-semibold'>User Info</p>
        <div className='flex flex-wrap justify-center gap-30 py-20'>
          {
            userInfo.map((info) => (

              <UserInfo
                key={info.id}
                image={info.image}
                title={info.title}
                definition={info.definition}
              />
            ))
          }
        </div>
      </div>
    </div>
  )
}

export default App 