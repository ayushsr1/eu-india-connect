import InvestmentOverview from "../../components/sections/trade-and-economy/investment-flows/InvestmentOverview";
import GlobalGateway from "../../components/sections/trade-and-economy/investment-flows/GlobalGateway";
import InvestmentSources from "../../components/sections/trade-and-economy/investment-flows/InvestmentSources";
import FDI from "../../components/sections/trade-and-economy/investment-flows/FDI";
import KeySectors from "../../components/sections/trade-and-economy/investment-flows/KeySectors";

export default function InvestmentFlows() {
  return (
    <>
      < InvestmentOverview/>
      {/* < GlobalGateway/> */}
      < InvestmentSources/>
      < FDI/>
      < KeySectors/>
    </>
  );
}