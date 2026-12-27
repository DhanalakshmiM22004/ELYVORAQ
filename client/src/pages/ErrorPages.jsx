import { useNavigate } from 'react-router-dom';
import ErrorLayout, { ICONS } from '../components/ErrorLayout';
const IMG = {
  notFound: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=2400&q=80',
  server: 'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=1600',
  forbidden: 'https://images.pexels.com/photos/1047940/pexels-photo-1047940.jpeg?auto=compress&cs=tinysrgb&w=1600',
  unauthorized: 'https://images.pexels.com/photos/2747448/pexels-photo-2747448.jpeg?auto=compress&cs=tinysrgb&w=1600',
  unavailable: 'https://images.pexels.com/photos/3052306/pexels-photo-3052306.jpeg?auto=compress&cs=tinysrgb&w=1600',
  badGateway: 'https://images.pexels.com/photos/6301776/pexels-photo-6301776.jpeg?auto=compress&cs=tinysrgb&w=1600',
  timeout: 'https://images.pexels.com/photos/1763067/pexels-photo-1763067.jpeg?auto=compress&cs=tinysrgb&w=1600',
  network: 'https://images.pexels.com/photos/3319726/pexels-photo-3319726.jpeg?auto=compress&cs=tinysrgb&w=1600',
  maintenance: 'https://images.pexels.com/photos/12265693/pexels-photo-12265693.jpeg?auto=compress&cs=tinysrgb&w=1600',
  payment: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=1600',
  session: 'https://images.pexels.com/photos/36675302/pexels-photo-36675302.jpeg?auto=compress&cs=tinysrgb&w=1600',
  booking: 'https://images.pexels.com/photos/1306791/pexels-photo-1306791.jpeg?auto=compress&cs=tinysrgb&w=1600',
};
const reload = () => window.location.reload();
const home = primary => ({ label: 'Go Back Home', to: '/', primary, icon: ICONS.home });
const RETRY = { label: 'Try Again', onClick: reload, primary: true, icon: ICONS.refresh };
const SUPPORT = { label: 'Contact Support', to: '/contact' };
const LOGIN = { label: 'Log In', to: '/login', primary: true, icon: ICONS.lock };

export const NotFound = () => <ErrorLayout image={IMG.notFound} code="404" title="Oops! Page Not Found" message="The page you are looking for might have been moved, deleted or never existed." actions={[home(true)]} />;
export const ServerError = () => <ErrorLayout image={IMG.server} code="500" tone="red" title="Internal Server Error" message="Unexpected server-side error. Please try again in a moment." actions={[RETRY, home(false)]} />;
export const Forbidden = () => <ErrorLayout image={IMG.forbidden} code="403" tone="amber" title="Access Forbidden" message="You do not have permission to view this page." actions={[home(true), SUPPORT]} />;
export const Unauthorized = () => <ErrorLayout image={IMG.unauthorized} code="401" tone="amber" title="Unauthorized" message="Please log in to continue." actions={[LOGIN, home(false)]} />;
export const ServiceUnavailable = () => <ErrorLayout image={IMG.unavailable} code="503" tone="red" title="Service Unavailable" message="The server is temporarily unavailable. Please try again shortly." actions={[RETRY, home(false)]} />;
export const BadGateway = () => <ErrorLayout image={IMG.badGateway} code="502" tone="red" title="Bad Gateway" message="The server received an invalid response. Please try again." actions={[RETRY, home(false)]} />;
export const RequestTimeout = () => <ErrorLayout image={IMG.timeout} code="408" tone="amber" title="Request Timeout" message="The request took too long. Please try again." actions={[RETRY, home(false)]} />;
export const NetworkError = () => <ErrorLayout image={IMG.network} icon="wifi" tone="blue" title="Network Error" message="Internet connection is unavailable. Check your connection and try again." actions={[RETRY, home(false)]} />;
export const Maintenance = () => <ErrorLayout image={IMG.maintenance} icon="wrench" tone="blue" title="Under Maintenance" message="Our website is temporarily under maintenance. We will be back soon." actions={[{ label: 'Check Again', onClick: reload, primary: true, icon: ICONS.refresh }, SUPPORT]} />;
export function PaymentFailed() {
  const navigate = useNavigate();
  return <ErrorLayout image={IMG.payment} icon="card" tone="red" title="Payment Failed" message="Your online payment was unsuccessful. Please check your details and try again." actions={[{ label: 'Try Payment Again', onClick: () => navigate(-1), primary: true, icon: ICONS.refresh }, SUPPORT]} />;
}
export const SessionExpired = () => <ErrorLayout image={IMG.session} icon="clock" tone="amber" title="Session Expired" message="Your session has expired. Please log in again to continue." actions={[{ ...LOGIN, label: 'Log In Again' }, home(false)]} />;
export const BookingFailed = () => <ErrorLayout image={IMG.booking} icon="ticket" tone="red" title="Booking Failed" message="Your event ticket booking could not be completed. Please try again." actions={[{ label: 'Back to Events', to: '/events', primary: true, icon: ICONS.ticket }, { label: 'Try Again', onClick: reload, icon: ICONS.refresh }]} />;
