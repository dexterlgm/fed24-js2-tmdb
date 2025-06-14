import { Alert } from "react-bootstrap";
import { Link } from "react-router";

interface AlertErrorProps {
	variant: string;
	err: string;
}

const AlertError: React.FC<AlertErrorProps> = ({ variant, err }) => {
	console.log(err);
	return (
		<Alert variant={variant} className="mx-3 my-3">
			<Alert.Heading>Error</Alert.Heading>
			<p>{err}</p>
			<hr />
			<Link to="/">Click here to go home</Link>
		</Alert>
	);
};

export default AlertError;
