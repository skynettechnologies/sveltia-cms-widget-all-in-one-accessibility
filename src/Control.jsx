import PropTypes from 'prop-types';
import React from 'react';
import {HomePage} from './HomePage';

export default class Control extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            mediaControlId: "",
            insertPos: null,
            editor: null
        }
    }

    static propTypes = {
        onChange: PropTypes.func.isRequired,
        forID: PropTypes.string,
        value: PropTypes.node,
        classNameWrapper: PropTypes.string.isRequired,
        onOpenMediaLibrary: PropTypes.func.isRequired,
    }

    static defaultProps = {
        value: '',
    }

    shouldComponentUpdate(nextProps) {
        /**
         * Always update if the value or getAsset changes.
         */
        return true
    }

    log(msg) {
        console.log(msg)
    }

    render() {
        const {
            value,
            onChange
        } = this.props;
        return (
            <div>
                <HomePage />
            </div>
        )
    }
}
