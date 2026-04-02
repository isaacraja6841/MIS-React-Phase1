import { Route, Routes } from 'react-router-dom';
import Login from '../layouts/Login';
import DashboardHome from '../pages/DashboardHome';
import UserCreation from '../ams/onboarding/UserCreation';
import RoleCreationUpdation from '../ams/onboarding/RoleCreationUpdation';
import Partneronboarding from '../ams/onboarding/PartnerOnboard';
import PartnerwiseCommercialConfiguration from '../ams/onboarding/Partnerwise-Commercial-Configuration';
import WhitelabelCommercial from '../ams/onboarding/WhitelabelCommercial';
import QuoationMarker from '../ams/onboarding/Quotation-Maker';
import BusinessConfiguration from '../ams/onboarding/Business-Configuration';
import PartnerwiseDownline from '../ams/CredentialConfig\'s/Partnerwise-Downline-Agent';
import CommunicationChannel from '../ams/CredentialConfig\'s/Communication-Channel-Provider';
import ChannelCredentials from '../ams/CredentialConfig\'s/Channel-Credentials';

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/dashboard" element={<DashboardHome />} />
      <Route path="/usercreation" element={<UserCreation />} />
      <Route path="/rolecreationupdation" element={<RoleCreationUpdation />} />
      <Route path="/partneronboard" element={<Partneronboarding />} />
      <Route path="/partnerwisecommercial" element={<PartnerwiseCommercialConfiguration />} />
      <Route path="/whitelabelcommercial" element={<WhitelabelCommercial />} />
      <Route path='/quotationmarker' element={<QuoationMarker />} />
      <Route path='/commercialbusiness' element={<BusinessConfiguration />} />
      <Route path='/partnerwise-downline' element={<PartnerwiseDownline />} />
      <Route path='/communicationchannel' element={<CommunicationChannel />} />
      <Route path='/channelcredentials' element={<ChannelCredentials />} />
    </Routes>
  );
}

export default AppRoutes;
