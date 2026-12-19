import { useParams } from 'react-router-dom';
import FarewellView from '../components/FarewellView.jsx';
import NotFound from './NotFound.jsx';
import { cards } from '../data/cards.js';
import { site } from '../data/site.js';

export default function NotePage() {
  const { id } = useParams();
  const card = cards.find((c) => c.id === id);
  if (!card) return <NotFound />;
  return <FarewellView key={card.id} name={card.name} message={card.message} photo={card.photo} senderName={site.sender} signOff={site.signOff} company={site.company} />;
}
