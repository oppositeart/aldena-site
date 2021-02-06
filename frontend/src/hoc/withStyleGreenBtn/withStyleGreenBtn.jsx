import s from "./withStyleGreenBtn.module.scss";

const withStyleGreenBtn = (Component) => {
    return (props) => {
        const {className, ...passThroughProps} = props;

        return (
            <Component className={className ? className + " " + s.btn : s.btn} {...passThroughProps} />
        );
    }
}

export default withStyleGreenBtn;
