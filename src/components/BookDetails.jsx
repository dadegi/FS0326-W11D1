import { Col, Row, Button } from "react-bootstrap";
import { FaShoppingCart } from "react-icons/fa";

const BookDetails = ({bookSelected}) => {
    if (!bookSelected) {
        return <h3 className="mt-3">Clicca su un libro per i dettagli</h3>
    }

    return (
        <div className="mt-3">
            <h2>{bookSelected.title}</h2>
            <Row className="mt-3">
                <Col sm={4}>
                    <img className="book-cover" src={bookSelected.imageUrl} alt={bookSelected.title} />
                </Col>
                <Col sm={8}>
                    <p>
                        <span className="fw-bold">Prezzo: </span>&euro; {bookSelected.price}
                    </p>
                    <p>
                        <span className="fw-bold">Descrizione: </span>{bookSelected.description}
                    </p>
                    <Button className="d-flex align-items-center">
                        <span className="me-2"></span>
                        <FaShoppingCart />
                    </Button>
                </Col>
            </Row>
        </div>
    )
};

export default BookDetails;
