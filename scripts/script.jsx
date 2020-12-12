"use strict";
/**
 * COMMENTSS
 * @author Celine Tran 
 * @version 2020-12
 */
let globals = {}

function setup() {
    globals.baseURL = "https://api.openweathermap.org/data/2.5/"
    globals.key= "57a94a13019a7bdbb869bd10552d0ba3"
    globals.output = document.querySelector('#output')
    // render the form
    ReactDOM.render(<CityForm/>, document.querySelector('#form'))
}

function getInfo(city) {
   // let url = new URL(`weather?q=${city}&units=metric&APPID=${globals.key}`,globals.baseURL);
    let url= `${globals.baseURL}weather?q=${city}&units=metric&APPID=${globals.key}`;
    console.log(url)
    getJSON(url, addPara)
}

function getJSON(uri, action) {
    fetch(uri)
        .then(response => {
            if (response.ok) {
                return response.json();
            }
             else if(response.status === 404) {
                throw new Error(`Error! City not found`);
            }
             else {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
        }).then(json => action(json))
        .catch(e => { console.log('Problem : ' + e.message + " " + uri); });
}

function handleError(error){
    console.log(error)
    ReactDOM.render(<Sun description={jsondata.weather[0].description} temp={Math.round(jsondata.main.temp)} />,
    globals.output)
}
function addPara(jsondata) {
    console.log(jsondata)
    // re render, each time, using props
    ReactDOM.render(<Sun description={jsondata.weather[0].description} temp={Math.round(jsondata.main.temp)} />,
        globals.output)
}



class CityForm extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            city: "London"  
        }
        this.handleChange = this.change.bind(this);
        this.handleSubmit = this.submit.bind(this);
    }
    change(e) {
            this.setState({ city: e.target.value })
        console.log(`change city to ${e.target.value}`)
    }
    submit(e) {
        e.preventDefault()
        console.log('fetch data ' + this.state.city)
        getInfo(this.state.city)
    }

render() {
    return (
        <form onSubmit={this.handleSubmit}>
                <label htmlFor="city" id="cityLabel">City: </label>
                <input type="text" id="cityInput" name="city" required value={this.state.city}  onChange={this.handleChange} />
            <button type='submit' id="submit">Get Weather</button>
        </form>);
}
}

class Sun extends React.Component {
    render() {
        const bg = { backgroundColor: "darkorange" }
        return (
            <div style={bg}>
                <p >description: {this.props.description} </p>
                <p >tempature: {this.props.temp}°C </p>
            </div>
        );
    }
}
setup()