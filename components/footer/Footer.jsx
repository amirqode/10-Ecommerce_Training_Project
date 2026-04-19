import Copyright from "./Copyright";
import FooterDetails from "./FooterDetails";
import Subscribtion from "./Subscribtion";

const Footer = () => {
    return (
        <div className="relative bg-primary-gray mt-36">
            <div className="custom-container">
                <Subscribtion />
                <FooterDetails />
                <Copyright />
            </div>
        </div>
    );
}

export default Footer;