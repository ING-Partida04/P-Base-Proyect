import Select from 'react-select';

export const Select_Color = ({
    color='rgb(0, 0, 0)',
    background='rgb(22, 22, 22)',
    size='100%',
    isOptions=[],
    isValue='',
    isPlaceholder='',
    onChange
}) => {

    return(
        <>
            <Select
                options={isOptions?.map(option => ({
                    value: option,
                    label: option
                }))}
                value={
                    isValue
                        ? {
                            value: isValue,
                            label: isValue
                        }
                        : null
                }
                placeholder={isPlaceholder}
                onChange={(selectedOption) => {
                    onChange?.(selectedOption?.value);
                }}
                styles={{
                    container: (base) => ({
                        ...base,
                        width: size,
                        fontFamily: "Work Sans"
                    }),
                    control: (base, state) => ({
                        ...base,
                        fontFamily: "Work Sans",
                        backgroundColor: background,
                        border: state.isFocused
                            ? "clamp(1px, 0.4vw, 3px) solid rgb(106, 133, 243)"
                            : `clamp(1px, 0.4vw, 3px)  solid ${color}`,
                        borderRadius: "clamp(8px, 2vw, 16px)",
                        boxShadow: "none",
                        cursor: 'pointer',

                        "&:hover": {
                            borderColor: "rgb(66, 96, 233)"
                        }
                    }),

                    singleValue: (base) => ({
                        ...base,
                        color: color,
                        fontFamily: "Work Sans"
                    }),

                    placeholder: (base) => ({
                        ...base,
                        color: color,
                        fontFamily: "Work Sans"
                    }),

                    menu: (base) => ({
                        ...base,
                        fontFamily: "Work Sans",
                        marginTop: "clamp(4px, 2vw, 12px)",
                        backgroundColor: background,
                        border: "1px solid rgba(255, 255, 255, 0.3)",
                        borderRadius: "clamp(8px, 2vw, 16px)",
                        overflow: "hidden"
                    }),

                    option: (base, state) => ({
                        ...base,
                        fontFamily: "Work Sans",
                        backgroundColor: state.isSelected
                            ? "rgb(30, 51, 145)"
                            : state.isFocused
                                ? "rgba(30, 51, 145, 0.5)"
                                : "transparent",
                        color: color,
                        cursor: "pointer"
                    }),

                    dropdownIndicator: (base, state) => ({
                        ...base,
                        fontFamily: "Work Sans",
                        color: state.isFocused
                            ? "rgb(106, 133, 243)"
                            : "white",

                        "&:hover": {
                            color: "rgb(66, 96, 233)"
                        }
                    })
                }}
            />
        </>
    );
}