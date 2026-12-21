import React from 'react';
import {Button} from "@mui/material";
import { Link } from 'react-router-dom'

function Services() {
    return (
        <div className={"services"}>
            <h1 className={"services__title"}>Services</h1>

            <div className={"service__buttons"}>
                <Button
                    className={"service__button"}
                    variant="contained"
                    component={Link}
                    to="/map"
                    size="large"
                >
                    Map
                </Button>
                <Button
                    className={"service__button"}
                    variant="contained"
                    component={Link}
                    to="/listofitems"
                    size="large"
                >
                    List of items
                </Button>
                <Button
                    className={"service__button"}
                    variant="contained"
                    component={Link}
                    to="/newuser"
                    size="large"
                >
                    New user
                </Button>
                <Button
                    className={"service__button"}
                    variant="contained"
                    component={Link}
                    to="/weather"
                    size="large"
                >
                    Weather
                </Button>
            </div>
        </div>
    )
}

export default Services;